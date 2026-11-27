import { QuestionType } from "@elearning/contracts";
import { pgEnum } from "drizzle-orm/pg-core";
import { enumValues } from "./_shared.js";

/** Enums shared by several modules; values come from the contracts package (single source). */
export const questionTypeEnum = pgEnum("question_type", enumValues(QuestionType));
