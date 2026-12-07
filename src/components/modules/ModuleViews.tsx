"use client";

import { Suspense } from "react";
import type { ModuleKind } from "./moduleKinds";
import ContactsApp from "./apps/ContactsApp";
import ChatsApp from "./apps/ChatsApp";
import BlogPostsApp from "./apps/BlogPostsApp";
import EcommerceApp from "./apps/EcommerceApp";
import NotesApp from "./apps/NotesApp";
import CalendarApp from "./apps/CalendarApp";
import EmailApp from "./apps/EmailApp";
import TicketsApp from "./apps/TicketsApp";
import KanbanApp from "./apps/KanbanApp";
import InvoiceListApp from "./apps/InvoiceListApp";
import InvoiceDetailApp from "./apps/InvoiceDetailApp";
import InvoiceCreateApp from "./apps/InvoiceCreateApp";
import InvoiceEditApp from "./apps/InvoiceEditApp";
import CaslApp from "./apps/CaslApp";
import AccountSettingsApp from "./apps/AccountSettingsApp";
import FaqApp from "./apps/FaqApp";
import CardsApp from "./apps/CardsApp";
import BannersApp from "./apps/BannersApp";
import ChartsWidgetsApp from "./apps/ChartsWidgetsApp";
import AutocompleteApp from "./apps/AutocompleteApp";
import ButtonsApp from "./apps/ButtonsApp";
import CheckboxApp from "./apps/CheckboxApp";
import RadioApp from "./apps/RadioApp";
import DateTimeApp from "./apps/DateTimeApp";
import SliderApp from "./apps/SliderApp";
import SwitchApp from "./apps/SwitchApp";
import FormLayoutApp from "./apps/FormLayoutApp";
import FormHorizontalApp from "./apps/FormHorizontalApp";
import FormVerticalApp from "./apps/FormVerticalApp";
import FormCustomApp from "./apps/FormCustomApp";
import FormWizardApp from "./apps/FormWizardApp";
import FormValidationApp from "./apps/FormValidationApp";
import TiptapEditorApp from "./apps/TiptapEditorApp";
import TablesBasicApp from "./apps/TablesBasicApp";
import TablesCollapsibleApp from "./apps/TablesCollapsibleApp";
import TablesEnhancedApp from "./apps/TablesEnhancedApp";
import TablesFixedHeaderApp from "./apps/TablesFixedHeaderApp";
import TablesPaginationApp from "./apps/TablesPaginationApp";
import TablesSearchApp from "./apps/TablesSearchApp";
import {
  FormsApp,
  PageApp,
  ProfileApp,
  TablesApp,
} from "./apps/AppsSuite";
import { KcsiDashboardGrid } from "./KcsiParts";
import { getModuleIdForKind, isKindEnabled } from "@/modules";
import DisabledModule from "./DisabledModule";

export function ModuleView({ kind, title }: { kind: ModuleKind; title: string }) {
  if (!isKindEnabled(kind)) {
    return <DisabledModule title={title} moduleId={getModuleIdForKind(kind)} />;
  }

  switch (kind) {
    case "contacts":
      return <ContactsApp />;
    case "chats":
      return <ChatsApp />;
    case "email":
      return <EmailApp />;
    case "notes":
      return <NotesApp />;
    case "kanban":
      return <KanbanApp />;
    case "calendar":
      return <CalendarApp />;
    case "tickets":
      return <TicketsApp />;
    case "invoice": {
      const t = title.toLowerCase();
      if (t.includes("detail")) {
        return (
          <Suspense fallback={null}>
            <InvoiceDetailApp />
          </Suspense>
        );
      }
      if (t.includes("create")) {
        return <InvoiceCreateApp />;
      }
      if (t.includes("edit")) {
        return (
          <Suspense fallback={null}>
            <InvoiceEditApp />
          </Suspense>
        );
      }
      return <InvoiceListApp />;
    }
    case "ecommerce":
      return <EcommerceApp title={title} />;
    case "blog":
      return <BlogPostsApp title={title} />;
    case "profile":
      return <ProfileApp title={title} />;
    case "form":
      return <FormsApp title={title} />;
    case "form-layout":
      return <FormLayoutApp />;
    case "form-horizontal":
      return <FormHorizontalApp />;
    case "form-vertical":
      return <FormVerticalApp />;
    case "form-custom":
      return <FormCustomApp />;
    case "form-wizard":
      return <FormWizardApp />;
    case "form-validation":
      return <FormValidationApp />;
    case "tiptap":
      return <TiptapEditorApp />;
    case "table":
      return <TablesApp title={title} />;
    case "table-basic":
      return <TablesBasicApp />;
    case "table-collapsible":
      return <TablesCollapsibleApp />;
    case "table-enhanced":
      return <TablesEnhancedApp />;
    case "table-fixed-header":
      return <TablesFixedHeaderApp />;
    case "table-pagination":
      return <TablesPaginationApp />;
    case "table-search":
      return <TablesSearchApp />;
    case "casl":
      return <CaslApp />;
    case "account-settings":
      return <AccountSettingsApp />;
    case "faq":
      return <FaqApp />;
    case "cards":
      return <CardsApp />;
    case "banners":
      return <BannersApp />;
    case "widgets-charts":
      return <ChartsWidgetsApp />;
    case "autocomplete":
      return <AutocompleteApp />;
    case "buttons":
      return <ButtonsApp />;
    case "checkbox":
      return <CheckboxApp />;
    case "radio":
      return <RadioApp />;
    case "date-time":
      return <DateTimeApp />;
    case "slider":
      return <SliderApp />;
    case "switch":
      return <SwitchApp />;
    case "page":
      return <PageApp title={title} />;
    case "dashboard":
      return <KcsiDashboardGrid />;
    default:
      return <PageApp title={title} />;
  }
}
