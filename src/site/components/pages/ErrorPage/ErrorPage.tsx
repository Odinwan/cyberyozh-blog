"use client";

import Button from "@mui/material/Button";
import { useTranslation } from "react-i18next";
import { PageContainer } from "@/site/components/layout/PageContainer";
import { PageTitle } from "@/site/components/shared/PageTitle";

export function ErrorPage({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();

  return (
    <PageContainer narrow>
      <PageTitle title={t("error.title")} subtitle={t("error.subtitle")} />
      <Button variant="contained" onClick={onRetry}>
        {t("error.retry")}
      </Button>
    </PageContainer>
  );
}
