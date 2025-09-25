// components/providers/forumFetchData.ts
import Forum from "../models/ForumModel";
import User from "../models/UserModel";

// ----- Types (در صورت داشتن تایپ‌های رسمی پروژه‌ات، جایگزین کن)
type ForumAnswer = {
  userId: string;
  answer: string;
  dateTime: any;
  answers?: ForumAnswer[];
};

type ForumDoc = {
  id: string;
  userId: string;
  title: string;
  question: string;
  dateTime: any;
  answers: ForumAnswer[];
};

type ForumCard = {
  id: string;
  title: string;
  question: string;
  name: string;
  dateTime: any;
  profile: string | null;
  medicalspecialties: string;
  answers: ForumAnswer[];
};

type AnswerCard = {
  id: string; // forum id
  answer: string;
  name: string;
  dateTime: any;
  profile: string | null;
  medicalspecialties: string;
  answers?: ForumAnswer[];
};

// اگر medicalspecialties آرایه/رشته/خالی بود، نرمالایز کن
function normalizeSpecialty(value: unknown): string {
  if (Array.isArray(value)) {
    const arr = value.filter((v) => v !== undefined && v !== null && v !== "");
    return arr.length ? arr.map((v) => String(v)).join(", ") : "Unknown";
  }
  if (value === undefined || value === null || value === "") return "Unknown";
  return String(value);
}

export const fetchForum = async (): Promise<ForumCard[]> => {
  // NOTE: Forum.query جنریک نمی‌گیرد؛ بعداً کَست می‌کنیم
  const forumsRaw = await Forum.query();
  const users = await User.query();

  const forums = (forumsRaw as unknown as ForumDoc[]) ?? [];

  const userMap = new Map<string, User>();
  for (const [, u] of users) userMap.set(u.uid, u);

  const fetchData: ForumCard[] = [];

  for (const forum of forums) {
    const user = userMap.get(forum.userId);
    if (!user) continue;

    const specialties = normalizeSpecialty(user.orgFields?.medicalspecialties);

    fetchData.push({
      id: forum.id,
      title: forum.title,
      question: forum.question,
      name: `${user.name.first ?? ""} ${user.name.last ?? ""}`.trim(),
      dateTime: forum.dateTime,
      profile: user.profile ?? null,
      medicalspecialties: specialties,
      answers: forum.answers ?? [],
    });
  }

  return fetchData;
};

export const fetchForumId = async (id: string): Promise<ForumCard | undefined> => {
  const forumsRaw = await Forum.query();
  const users = await User.query();

  const forums = (forumsRaw as unknown as ForumDoc[]) ?? [];

  const userMap = new Map<string, User>();
  for (const [, u] of users) userMap.set(u.uid, u);

  const forum = forums.find((f) => f.id === id);
  if (!forum) return undefined;

  const user = userMap.get(forum.userId);
  if (!user) return undefined;

  const specialties = normalizeSpecialty(user.orgFields?.medicalspecialties);

  return {
    id: forum.id,
    title: forum.title,
    question: forum.question,
    name: `${user.name.first ?? ""} ${user.name.last ?? ""}`.trim(),
    dateTime: forum.dateTime,
    profile: user.profile ?? null,
    medicalspecialties: specialties,
    answers: forum.answers ?? [],
  };
};

export const fetchAnswers = async (id: string): Promise<AnswerCard[]> => {
  const forumsRaw = await Forum.query();
  const users = await User.query();

  const forums = (forumsRaw as unknown as ForumDoc[]) ?? [];
  const forum = forums.find((f) => f.id === id);
  if (!forum) return [];

  const userMap = new Map<string, User>();
  for (const [, u] of users) userMap.set(u.uid, u);

  const fetchData: AnswerCard[] = [];

  for (const ans of forum.answers ?? []) {
    const user = userMap.get(ans.userId);
    if (!user) continue;

    const specialties = normalizeSpecialty(user.orgFields?.medicalspecialties);

    fetchData.push({
      id: forum.id,
      answer: ans.answer,
      name: `${user.name.first ?? ""} ${user.name.last ?? ""}`.trim(),
      dateTime: ans.dateTime,
      profile: user.profile ?? null,
      medicalspecialties: specialties,
      answers: ans.answers ?? [],
    });
  }

  return fetchData;
};
