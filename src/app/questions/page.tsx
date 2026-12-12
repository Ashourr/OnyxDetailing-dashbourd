"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import QuestionsManager from "@/components/questions/QuestionsManager";

export default function QuestionsPage() {
  return (
    <DashboardShell
      searchPlaceholder="ابحث في الأسئلة أو الإجابات (عربي أو إنجليزي)..."
      primaryActionLabel="إضافة سؤال"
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
