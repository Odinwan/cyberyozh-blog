"use client";

import { useTranslation } from "react-i18next";
import { PageContainer } from "@/site/components/layout/PageContainer";
import { LinkButton } from "@/site/components/shared/LinkButton";
import { PageTitle } from "@/site/components/shared/PageTitle";
import { routes } from "@/site/routes";

export function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <PageContainer narrow>
      <PageTitle title={t("notFound.title")} subtitle={t("notFound.subtitle")} />
      <LinkButton variant="contained" href={routes.home()}>
        {t("notFound.back")}
      </LinkButton>
    </PageContainer>
  );
}
