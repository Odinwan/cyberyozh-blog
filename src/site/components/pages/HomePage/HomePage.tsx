"use client";

import { useTranslation } from "react-i18next";
import { PageContainer } from "@/site/components/layout/PageContainer";
import { PageTitle } from "@/site/components/shared/PageTitle";
import { useHomePage } from "./hooks/useHomePage";
import { PostFeed } from "./components/PostFeed";

export function HomePage() {
  const { t } = useTranslation("posts");
  const page = useHomePage();

  return (
    <PageContainer>
      <PageTitle title={t("home.title")} subtitle={t("home.subtitle", { count: page.total })} />
      <PostFeed {...page} />
    </PageContainer>
  );
}
