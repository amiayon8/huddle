import {
  MicroSquad,
  MacroSquad,
  SquadMember,
  SquadActivityPing,
  SquadProject,
} from "../types/huddle";
import { HTML_COURSE } from "./courseCatalog";

export const defaultSquadMembers: SquadMember[] = [];
export const defaultSquadProject: SquadProject | undefined = undefined;
export const defaultActivityPings: SquadActivityPing[] = [];

export const defaultMicroSquad: MicroSquad = {
  id: "squad-1",
  name: `${HTML_COURSE.shortTitle} Study Group`,
  skillFocus: HTML_COURSE.courseMetadata.courseTitle,
  sharedGoal: HTML_COURSE.courseMetadata.pedagogicalDesign.milestones,
  currentProgress: 0,
  targetProgress: HTML_COURSE.courseMetadata.totalDays,
  inviteCode: "HUDDLE-HTML-07",
  members: [],
  activityPings: [],
};

export const defaultMacroSquad: MacroSquad = {
  id: "macro-squad-1",
  name: `${HTML_COURSE.shortTitle} Cohort`,
  description: HTML_COURSE.courseMetadata.pedagogicalDesign.pacing,
  trackCategory: HTML_COURSE.category,
  membersCount: 0,
  members: [],
  milestoneUpdates: [],
};

export const presetAvailableSquads: MicroSquad[] = [];
