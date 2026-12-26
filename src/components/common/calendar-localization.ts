import { calendarMessages } from "@/i18n/ui"
import { ja } from "date-fns/locale"
import type { ComponentProps } from "react"
import type { Calendar } from "@/components/ui/calendar"

const fullDate = new Intl.DateTimeFormat("ja", { dateStyle: "full" })
const month = new Intl.DateTimeFormat("ja", { year: "numeric", month: "long" })

const messages = calendarMessages.ja

export const japaneseCalendar = {
  locale: ja,
  labels: {
    labelNav: () => messages.navigation,
    labelPrevious: () => messages.previousMonth,
    labelNext: () => messages.nextMonth,
    labelGrid: (date) => month.format(date),
    labelDayButton: (date, { today, selected }) => {
      const formatted = fullDate.format(date)
      const day = today ? messages.today(formatted) : formatted
      return selected ? messages.selected(day) : day
    },
  },
} satisfies Pick<ComponentProps<typeof Calendar>, "locale" | "labels">
