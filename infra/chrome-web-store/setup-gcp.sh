#!/usr/bin/env bash
# One-time GCP setup for keyless Chrome Web Store publishing from GitHub Actions.
#
# Creates: a project with the Chrome Web Store API enabled, one service account
# (CWS allows one per publisher), and a Workload Identity Federation pool that
# trusts GitHub OIDC tokens only from igor-sirotin's repos, only for jobs running
# in the `chrome-web-store` environment, and only for the repos listed below.
#
# Idempotent: re-run it after adding a repo to REPOS.
# Needs: gcloud, logged in as Igor (gcloud auth login), billing not required.
set -euo pipefail

PROJECT_ID="${PROJECT_ID:-igorsirotin-cws}"
SA_NAME="cws-publisher"
POOL="github"
PROVIDER="github"
GH_OWNER="igor-sirotin"
GH_OWNER_ID="25482501" # numeric id: survives a rename, can't be squatted
ENVIRONMENT="chrome-web-store"
REPOS=(
  github-pr-diffstat-filter
  github-pr-checks-expander
)

SA_EMAIL="${SA_NAME}@${PROJECT_ID}.iam.gserviceaccount.com"

if ! gcloud projects describe "$PROJECT_ID" >/dev/null 2>&1; then
  gcloud projects create "$PROJECT_ID" --name="Chrome Web Store publishing"
fi
gcloud config set project "$PROJECT_ID" >/dev/null
PROJECT_NUMBER="$(gcloud projects describe "$PROJECT_ID" --format='value(projectNumber)')"

gcloud services enable \
  chromewebstore.googleapis.com \
  iam.googleapis.com \
  iamcredentials.googleapis.com \
  sts.googleapis.com

if ! gcloud iam service-accounts describe "$SA_EMAIL" >/dev/null 2>&1; then
  gcloud iam service-accounts create "$SA_NAME" --display-name="Chrome Web Store publisher (GitHub Actions)"
fi

if ! gcloud iam workload-identity-pools describe "$POOL" --location=global >/dev/null 2>&1; then
  gcloud iam workload-identity-pools create "$POOL" --location=global --display-name="GitHub Actions"
fi

CONDITION="assertion.repository_owner_id == '${GH_OWNER_ID}' && assertion.environment == '${ENVIRONMENT}'"
MAPPING="google.subject=assertion.sub,attribute.repository=assertion.repository,attribute.repository_owner_id=assertion.repository_owner_id,attribute.environment=assertion.environment"
if ! gcloud iam workload-identity-pools providers describe "$PROVIDER" --location=global --workload-identity-pool="$POOL" >/dev/null 2>&1; then
  gcloud iam workload-identity-pools providers create-oidc "$PROVIDER" \
    --location=global --workload-identity-pool="$POOL" \
    --display-name="GitHub OIDC" \
    --issuer-uri="https://token.actions.githubusercontent.com" \
    --attribute-mapping="$MAPPING" \
    --attribute-condition="$CONDITION"
else
  gcloud iam workload-identity-pools providers update-oidc "$PROVIDER" \
    --location=global --workload-identity-pool="$POOL" \
    --attribute-mapping="$MAPPING" \
    --attribute-condition="$CONDITION"
fi

POOL_ID="projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/${POOL}"
for repo in "${REPOS[@]}"; do
  gcloud iam service-accounts add-iam-policy-binding "$SA_EMAIL" \
    --role="roles/iam.workloadIdentityUser" \
    --member="principalSet://iam.googleapis.com/${POOL_ID}/attribute.repository/${GH_OWNER}/${repo}" \
    --condition=None >/dev/null
  echo "bound ${GH_OWNER}/${repo}"
done

cat <<OUT

Done. Next:
1. Chrome Web Store Developer Dashboard -> Account -> Service account: add
     ${SA_EMAIL}
2. In each extension repo, set these Actions variables (not secrets):
     GCP_WIF_PROVIDER   ${POOL_ID}/providers/${PROVIDER}
     CWS_SERVICE_ACCOUNT ${SA_EMAIL}
     CWS_PUBLISHER_ID   <Dashboard -> Account -> Publisher ID>
     CWS_ITEM_ID        <the item's 32-char ID>
   and create the environment '${ENVIRONMENT}' with yourself as required reviewer.
OUT
