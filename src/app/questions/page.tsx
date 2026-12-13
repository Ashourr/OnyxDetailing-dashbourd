"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import QuestionsManager from "@/components/questions/QuestionsManager";

export default function QuestionsPage() {
  return (
    <DashboardShell
      searchPlaceholder={{
        ar: "ابحث في الأسئلة أو الإجابات (عربي أو إنجليزي)...",
        en: "Search questions or answers (Arabic or English)...",
      }}
      primaryActionLabel={{ ar: "إضافة سؤال", en: "Add Question" }}
    >
      {({ searchQuery, quickAddOpen, onCloseQuickAdd }) => (
        <QuestionsManager
          searchQuery={searchQuery}
          quickAddOpen={quickAddOpen}
          onCloseQuickAdd={onCloseQuickAdd}
        />
      )}
    </DashboardShell>
  );
}
