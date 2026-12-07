"use client";

import PageContainer from "@/components/shared/PageContainer";
import {
  getModuleIdForKind,
  getModuleIdForRoute,
  isKindEnabled,
  isRouteEnabled,
} from "@/modules";
import DisabledModule from "./DisabledModule";
import { ModuleView } from "./ModuleViews";
import { inferModuleKind, type ModuleKind } from "./moduleKinds";
import KcsiPageShell from "./KcsiPageShell";

type ModulePageProps = {
  title: string;
  description?: string;
  kind?: ModuleKind;
  routeHint?: string;
};

export default function ModulePage({
  title,
  description,
  kind,
  routeHint,
}: ModulePageProps) {
  const resolvedKind = kind ?? inferModuleKind(routeHint || title);
  const desc =
    description ??
    `${title} module for KCSI Template — KCSI style layout with local assets.`;

  const routeKey = routeHint || "";
  const moduleId =
    (routeKey ? getModuleIdForRoute(routeKey.startsWith("/") ? routeKey : `/${routeKey}`) : null) ??
    getModuleIdForKind(resolvedKind);
  const enabled =
    (routeKey ? isRouteEnabled(routeKey.startsWith("/") ? routeKey : `/${routeKey}`) : true) &&
    isKindEnabled(resolvedKind);

  // App shells already fill the content area; skip extra title chrome.
  const skipShell = [
    "contacts",
    "chats",
    "email",
    "blog",
    "notes",
    "tickets",
    "kanban",
  ].includes(resolvedKind);
  const invoiceFullApp = resolvedKind === "invoice";
  const caslFullApp = resolvedKind === "casl";
  const accountSettingsFullApp = resolvedKind === "account-settings";
  const faqFullApp = resolvedKind === "faq";
  const cardsFullApp = resolvedKind === "cards";
  const bannersFullApp = resolvedKind === "banners";
  const chartsFullApp = resolvedKind === "widgets-charts";
  const autocompleteFullApp = resolvedKind === "autocomplete";
  const buttonsFullApp = resolvedKind === "buttons";
  const checkboxFullApp = resolvedKind === "checkbox";
  const radioFullApp = resolvedKind === "radio";
  const dateTimeFullApp = resolvedKind === "date-time";
  const sliderFullApp = resolvedKind === "slider";
  const switchFullApp = resolvedKind === "switch";
  const formsTablesFullApp = [
    "form-layout",
    "form-horizontal",
    "form-vertical",
    "form-custom",
    "form-wizard",
    "form-validation",
    "tiptap",
    "table-basic",
    "table-collapsible",
    "table-enhanced",
    "table-fixed-header",
    "table-pagination",
    "table-search",
  ].includes(resolvedKind);
  const useShell = !(
    skipShell ||
    invoiceFullApp ||
    caslFullApp ||
    accountSettingsFullApp ||
    faqFullApp ||
    cardsFullApp ||
    bannersFullApp ||
    chartsFullApp ||
    autocompleteFullApp ||
    buttonsFullApp ||
    checkboxFullApp ||
    radioFullApp ||
    dateTimeFullApp ||
    sliderFullApp ||
    switchFullApp ||
    formsTablesFullApp
  );

  const body = !enabled ? (
    <DisabledModule title={title} moduleId={moduleId} />
  ) : (
    <ModuleView kind={resolvedKind} title={title} />
  );

  return (
    <PageContainer title={title} description={desc}>
      {useShell && enabled ? (
        <KcsiPageShell title={title}>{body}</KcsiPageShell>
      ) : (
        body
      )}
    </PageContainer>
  );
}
