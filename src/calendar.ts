import { WorkspaceLeaf, moment } from "obsidian";
import type { Moment } from "moment";
import { getDailyNote } from "obsidian-daily-notes-interface";
import { openPopover, renderCalendar } from "obsidian-ui-kit/dom";
import { allDailyNotesSafe, openOrCreate } from "./dailyNotes";
import type { DailyNoteCalendarSettings } from "./settings";

/** Zero-based weekdays (0 = Sunday) for each week-start setting. "locale" is left to the kit. */
const WEEK_STARTS: Record<string, number> = { sunday: 0, monday: 1, saturday: 6 };

/** Opens a month calendar under an element. Picking a day opens its note. Returns a close function. */
export function openCalendar(
  settings: DailyNoteCalendarSettings,
  leaf: WorkspaceLeaf,
  anchor: HTMLElement,
  selected: Moment
): () => void {
  const notes = allDailyNotesSafe();
  return openPopover(anchor, (el, close) => {
    renderCalendar(el.createDiv(), {
      value: selected.format("YYYY-MM-DD"),
      weekStart: WEEK_STARTS[settings.weekStart],
      hasNote: (day) => getDailyNote(moment(day, "YYYY-MM-DD"), notes) != null,
      onPick: (day) => {
        close();
        void openOrCreate(moment(day, "YYYY-MM-DD"), leaf);
      },
    });
  });
}
