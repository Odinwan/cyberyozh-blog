import Typography from "@mui/material/Typography";
import type { SupportedLocale } from "@/core/i18n/localeConfig";
import { getServerT } from "@/core/i18n/server";
import { LinkButton } from "@/site/components/shared/LinkButton";
import { routes } from "@/site/routes";
import { PostArrowKeys } from "./PostArrowKeys";
import { Root } from "./PostPager.styled";

interface PostPagerProps {
  locale: SupportedLocale;
  prevId: number | null;
  nextId: number | null;
}

export function PostPager({ locale, prevId, nextId }: PostPagerProps) {
  const t = getServerT(locale, "posts");

  return (
    <Root aria-label={t("pager.label")}>
      {prevId !== null && (
        <LinkButton
          variant="outlined"
          href={routes.post(prevId)}
          rel="prev"
          aria-keyshortcuts="ArrowLeft"
        >
          {t("pager.prev", { id: prevId })}
        </LinkButton>
      )}
      {prevId === null && <span />}
      <Typography variant="body2" color="text.secondary" data-slot="postpager-hint" aria-hidden>
        <kbd>←</kbd> <kbd>→</kbd> {t("pager.hint")}
      </Typography>
      {nextId !== null && (
        <LinkButton
          variant="outlined"
          href={routes.post(nextId)}
          rel="next"
          aria-keyshortcuts="ArrowRight"
        >
          {t("pager.next", { id: nextId })}
        </LinkButton>
      )}
      {nextId === null && <span />}
      <PostArrowKeys prevId={prevId} nextId={nextId} />
    </Root>
  );
}
