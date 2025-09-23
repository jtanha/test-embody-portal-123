"use client";

import { Dialog, DialogContent, DialogHeader } from "@/components/Dialog";
import Loading from "@/components/Loading/Loading";
import User, { Roles } from "@/components/models/UserModel";
import { customFetch } from "@/components/providers/customFetch";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import moment from "moment-timezone";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import Link from "next/link";
import { Verify } from "iconsax-react";

type PatientCaseProfile = {
  // 1. Demographics
  patientId: string;
  alias: string;
  ageDob: string;
  sexGender: string;
  raceEthnicity: string;
  preferredLanguage: string;
  contact: string;

  // 2. Presenting Complaint
  chiefComplaint: string;
  onsetDuration: string;
  severityProgression: string;
  associatedSymptoms: string;

  // 3. HPI
  narrativeSummary: string;
  aggravatingRelievingFactors: string;
  impactOnDailyLife: string;

  // 4. Past Medical History
  chronicConditions: string;
  pastIllnessesHospitalizations: string;
  surgeriesProcedures: string;

  // 5. Medications & Allergies
  currentMedications: string;
  otcSupplements: string;
  allergiesReactions: string;

  // 6. Family History
  hereditaryConditions: string;

  // 7. Social History
  occupation: string;
  livingSituation: string;
  tobaccoAlcoholDrugs: string;
  dietExercise: string;
  caregiverSupport: string;

  // 8. Review of Systems
  rosPositives: string;
  rosNegatives: string;

  // 9. Physical Exam
  vitalSigns: string;
  keyExamFindings: string;

  // 10. Diagnostics & Labs
  imaging: string;
  bloodTests: string;
  pathologyBiomarkers: string;

  // 11. Assessment
  differentials: string;
  workingDiagnosis: string;

  // 12. Plan
  immediatePlan: string;
  longTermPlan: string;
  referralsFollowup: string;

  // 13. Patient Preferences & Goals
  advanceDirectives: string;
  culturalConsiderations: string;
  goalsOfCare: string;

  // 14. AI / Training Notes
  riskFactors: string;
  learnerPrompts: string;
  communicationStyle: string;
};

const initialPatientCase: PatientCaseProfile = {
  patientId: "",
  alias: "",
  ageDob: "",
  sexGender: "",
  raceEthnicity: "",
  preferredLanguage: "",
  contact: "",

  chiefComplaint: "",
  onsetDuration: "",
  severityProgression: "",
  associatedSymptoms: "",

  narrativeSummary: "",
  aggravatingRelievingFactors: "",
  impactOnDailyLife: "",

  chronicConditions: "",
  pastIllnessesHospitalizations: "",
  surgeriesProcedures: "",

  currentMedications: "",
  otcSupplements: "",
  allergiesReactions: "",

  hereditaryConditions: "",

  occupation: "",
  livingSituation: "",
  tobaccoAlcoholDrugs: "",
  dietExercise: "",
  caregiverSupport: "",

  rosPositives: "",
  rosNegatives: "",

  vitalSigns: "",
  keyExamFindings: "",

  imaging: "",
  bloodTests: "",
  pathologyBiomarkers: "",

  differentials: "",
  workingDiagnosis: "",

  immediatePlan: "",
  longTermPlan: "",
  referralsFollowup: "",

  advanceDirectives: "",
  culturalConsiderations: "",
  goalsOfCare: "",

  riskFactors: "",
  learnerPrompts: "",
  communicationStyle: "",
};

export default function Page() {
  const [userData, setUserData] = useState<User[]>([]);
  const [inputEmail, setInputEmail] = useState("");
  const [isVisibale, setIsVisibale] = useState(false);
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsloading] = useState(false);
  const [isCreated, setIsCreated] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [datetime1, setDatetime1] = useState("");
  const [datetime2, setDatetime2] = useState("");
  const [findEmails, setFindEmails] = useState(false);
  const [selectedHostId, setSelectedHostId] = useState<string | undefined>();

  const [patientCase, setPatientCase] =
    useState<PatientCaseProfile>(initialPatientCase);

  const session = useSession();

  // Email hints start --------------------------------------------------------------
  const [showhint, setShowHint] = useState<boolean>(false);
  const [searchedUser, setSearchedUser] = useState<User | null>(null);
  const [addedUsers, setAddedUsers] = useState<User[]>([]);

  useEffect(() => {
    if (inputEmail.length >= 3 && userData.length > 0) {
      let found: User | null = null;

      for (const user of userData) {
        const hay =
          (user as any)?.email?.toLowerCase?.() +
            " " +
            ((user as any)?.name)?.toLowerCase?.();
        if (hay.includes(inputEmail.toLowerCase())) {
          found = user;
          break;
        }
      }

      if (found) {
        setShowHint(true);
        setSearchedUser(found);
        if ((found as any)?.email === inputEmail) {
          setShowHint(false);
        }
      } else {
        setShowHint(false);
        setSearchedUser(null);
      }
    } else {
      setShowHint(false);
      setSearchedUser(null);
    }
  }, [inputEmail, userData]);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await User.query();
      setUserData(user.values().toArray());
      setLoading(false);
    };
    fetchUser();
  }, []);

  const inputEmailHandler = (e: any) => {
    setInputEmail(e.target.value);
  };

  const addEmailBtnHandler = (e: any) => {
    e.preventDefault();

    if (searchedUser != null) {
      for (const u of addedUsers) {
        if ((u as any).email === (searchedUser as any).email) {
          return;
        }
      }

      setAddedUsers((prevUsers) => [...prevUsers, searchedUser]);
      setIsVisibale(true);
      setInputEmail("");
    }
  };

  const updatePatientCase =
    (key: keyof PatientCaseProfile) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setPatientCase((prev) => ({ ...prev, [key]: value }));
    };

  const submitHandler = async (e: any) => {
    e.preventDefault();
    setIsloading(true);
    setFindEmails(true);

    if (title === "" || description === "" || datetime1 === "" || datetime2 === "") {
      setIsError(true);
      setIsloading(false);
      setFindEmails(false);
      return;
    }

    // Pre-process the users
    const attendees: { id: string; email: string }[] = addedUsers.map((u: any) => ({
      id: u.uid,
      email: u.email,
    }));

    // Process Time (به UTC)
    const startTime = moment(datetime1, "YYYY-MM-DDTHH:mm")
      .utc()
      .format("YYYY-MM-DDTHH:mm");
    const endTime = moment(datetime2, "YYYY-MM-DDTHH:mm")
      .utc()
      .format("YYYY-MM-DDTHH:mm");

    const hostId = selectedHostId ?? (session as any)?.data?.user?.uid;

    const data: any = {
      title,
      description,
      startDateTime: startTime,
      endDateTime: endTime,
      attendees,
      hostId,
      patientCase,
    };

    console.log(data);
    

    const res = await customFetch("/event/schedule-aitwins", data);

    setIsCreated(true);
    setIsloading(false);
    setFindEmails(false);
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="px-8 w-full">
      {/* Error Dialog */}
      <Dialog open={isError}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Please Complete Data to schedule a presentation meeting
            </h1>
          </DialogHeader>
          <button
            onClick={() => setIsError(false)}
            className="m-auto w-1/3 rounded-md bg-blue-800 py-3 text-white"
          >
            Close
          </button>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={isCreated}>
        <DialogContent className="min-w-[850px] gap-9 bg-fog">
          <DialogHeader className="h-fit justify-center gap-4 border-b-4 pb-2">
            <h1 className="text-center text-xl font-semibold">
              Your Presentation meeting is scheduled!
            </h1>
          </DialogHeader>
          <Link
            href={"/dashboard/adminEventArchive"}
            className="m-auto flex w-1/3 cursor-pointer justify-center gap-x-2 rounded-md bg-[#01C07D] py-3 text-white"
          >
            Ok <Verify size={20} />
          </Link>
        </DialogContent>
      </Dialog>

      <h2 className="mb-10 mt-12 text-2xl font-semibold text-midnight md:mt-19 md:text-3xl lg:text-5xl">
        Schedule AI Twins Event
      </h2>

      <div className="rounded-lg bg-white">
        <form className="px-4 py-5">
          {/* Title */}
          <div className="mb-8 flex flex-col">
            <label htmlFor="title" className="mb-1 text-sm text-midnight">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Title"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
              required
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="mb-8 flex flex-col">
            <label htmlFor="description" className="mb-1 text-sm text-midnight">
              Description <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="description"
              name="description"
              placeholder="Description"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
              required
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Start Date/Time */}
          <div className="mb-8 flex flex-col">
            <label htmlFor="startDateAndTime" className="mb-1 text-sm text-midnight">
              Start Date/ Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="date1"
              name="startDateAndTime"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-200 focus:outline-none"
              required
              onChange={(e) => setDatetime1(e.target.value)}
            />
          </div>

          {/* End Date/Time */}
          <div className="mb-8 flex flex-col">
            <label htmlFor="time" className="mb-1 text-sm text-midnight">
              End Date/ Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              id="date2"
              name="time"
              className="rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-200 focus:outline-none"
              required
              onChange={(e) => setDatetime2(e.target.value)}
            />
          </div>

          {/* --------------------- Patient Case Profile (NEW) --------------------- */}
          <div className="mb-10 rounded-lg border border-neutral-200 p-4">
            <h3 className="text-lg font-semibold text-midnight mb-4">
              Patient Case Profile
            </h3>

            {/* 1. Demographics */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">1. Demographics</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Patient ID / Case Code"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.patientId}
                  onChange={updatePatientCase("patientId")}
                />
                <input
                  placeholder="Name (or Alias for Simulation)"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.alias}
                  onChange={updatePatientCase("alias")}
                />
                <input
                  placeholder="Age / DOB"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.ageDob}
                  onChange={updatePatientCase("ageDob")}
                />
                <input
                  placeholder="Sex / Gender"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.sexGender}
                  onChange={updatePatientCase("sexGender")}
                />
                <input
                  placeholder="Race / Ethnicity (if relevant)"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.raceEthnicity}
                  onChange={updatePatientCase("raceEthnicity")}
                />
                <input
                  placeholder="Preferred Language"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.preferredLanguage}
                  onChange={updatePatientCase("preferredLanguage")}
                />
                <input
                  placeholder="Contact / Emergency Contact"
                  className="rounded-md border border-neutral-200 p-2 md:col-span-2"
                  value={patientCase.contact}
                  onChange={updatePatientCase("contact")}
                />
              </div>
            </div>

            {/* 2. Presenting Complaint */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">2. Presenting Complaint</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <textarea
                  placeholder="Chief Complaint (in patient’s own words)"
                  className="rounded-md border border-neutral-200 p-2 md:col-span-2"
                  value={patientCase.chiefComplaint}
                  onChange={updatePatientCase("chiefComplaint")}
                  rows={3}
                />
                <input
                  placeholder="Onset & Duration"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.onsetDuration}
                  onChange={updatePatientCase("onsetDuration")}
                />
                <input
                  placeholder="Severity / Progression"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.severityProgression}
                  onChange={updatePatientCase("severityProgression")}
                />
                <input
                  placeholder="Associated Symptoms"
                  className="rounded-md border border-neutral-200 p-2 md:col-span-2"
                  value={patientCase.associatedSymptoms}
                  onChange={updatePatientCase("associatedSymptoms")}
                />
              </div>
            </div>

            {/* 3. HPI */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">3. History of Present Illness (HPI)</h4>
              <textarea
                placeholder="Narrative Summary"
                className="rounded-md border border-neutral-200 p-2 w-full mb-3"
                value={patientCase.narrativeSummary}
                onChange={updatePatientCase("narrativeSummary")}
                rows={3}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Aggravating / Relieving Factors"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.aggravatingRelievingFactors}
                  onChange={updatePatientCase("aggravatingRelievingFactors")}
                />
                <input
                  placeholder="Impact on Daily Life"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.impactOnDailyLife}
                  onChange={updatePatientCase("impactOnDailyLife")}
                />
              </div>
            </div>

            {/* 4. Past Medical History */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">4. Past Medical History</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Chronic Conditions"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.chronicConditions}
                  onChange={updatePatientCase("chronicConditions")}
                />
                <input
                  placeholder="Past Illnesses / Hospitalizations"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.pastIllnessesHospitalizations}
                  onChange={updatePatientCase("pastIllnessesHospitalizations")}
                />
                <input
                  placeholder="Surgeries / Procedures"
                  className="rounded-md border border-neutral-200 p-2 md:col-span-2"
                  value={patientCase.surgeriesProcedures}
                  onChange={updatePatientCase("surgeriesProcedures")}
                />
              </div>
            </div>

            {/* 5. Medications & Allergies */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">5. Medications & Allergies</h4>
              <textarea
                placeholder="Current Medications (name, dose, frequency)"
                className="rounded-md border border-neutral-200 p-2 w-full mb-3"
                value={patientCase.currentMedications}
                onChange={updatePatientCase("currentMedications")}
                rows={2}
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="OTC / Supplements"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.otcSupplements}
                  onChange={updatePatientCase("otcSupplements")}
                />
                <input
                  placeholder="Allergies & Reactions"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.allergiesReactions}
                  onChange={updatePatientCase("allergiesReactions")}
                />
              </div>
            </div>

            {/* 6. Family History */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">6. Family History</h4>
              <input
                placeholder="Relevant Hereditary Conditions"
                className="rounded-md border border-neutral-200 p-2 w-full"
                value={patientCase.hereditaryConditions}
                onChange={updatePatientCase("hereditaryConditions")}
              />
            </div>

            {/* 7. Social History */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">7. Social History</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Occupation"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.occupation}
                  onChange={updatePatientCase("occupation")}
                />
                <input
                  placeholder="Living Situation"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.livingSituation}
                  onChange={updatePatientCase("livingSituation")}
                />
                <input
                  placeholder="Tobacco / Alcohol / Drugs"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.tobaccoAlcoholDrugs}
                  onChange={updatePatientCase("tobaccoAlcoholDrugs")}
                />
                <input
                  placeholder="Diet / Exercise"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.dietExercise}
                  onChange={updatePatientCase("dietExercise")}
                />
                <input
                  placeholder="Caregiver / Social Support"
                  className="rounded-md border border-neutral-200 p-2 md:col-span-2"
                  value={patientCase.caregiverSupport}
                  onChange={updatePatientCase("caregiverSupport")}
                />
              </div>
            </div>

            {/* 8. Review of Systems */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">8. Review of Systems (ROS)</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Pertinent Positives"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.rosPositives}
                  onChange={updatePatientCase("rosPositives")}
                />
                <input
                  placeholder="Pertinent Negatives"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.rosNegatives}
                  onChange={updatePatientCase("rosNegatives")}
                />
              </div>
            </div>

            {/* 9. Physical Exam */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">9. Physical Exam Findings</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Vital Signs (BP, HR, RR, Temp, O2 Sat, BMI)"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.vitalSigns}
                  onChange={updatePatientCase("vitalSigns")}
                />
                <input
                  placeholder="Key Exam Findings"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.keyExamFindings}
                  onChange={updatePatientCase("keyExamFindings")}
                />
              </div>
            </div>

            {/* 10. Diagnostics & Labs */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">10. Diagnostics & Labs</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  placeholder="Imaging"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.imaging}
                  onChange={updatePatientCase("imaging")}
                />
                <input
                  placeholder="Blood Tests"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.bloodTests}
                  onChange={updatePatientCase("bloodTests")}
                />
                <input
                  placeholder="Pathology / Biomarkers"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.pathologyBiomarkers}
                  onChange={updatePatientCase("pathologyBiomarkers")}
                />
              </div>
            </div>

            {/* 11. Assessment */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">11. Assessment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  placeholder="Differential Diagnoses"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.differentials}
                  onChange={updatePatientCase("differentials")}
                />
                <input
                  placeholder="Working Diagnosis"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.workingDiagnosis}
                  onChange={updatePatientCase("workingDiagnosis")}
                />
              </div>
            </div>

            {/* 12. Plan */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">12. Plan</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  placeholder="Immediate Plan"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.immediatePlan}
                  onChange={updatePatientCase("immediatePlan")}
                />
                <input
                  placeholder="Long-Term Plan"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.longTermPlan}
                  onChange={updatePatientCase("longTermPlan")}
                />
                <input
                  placeholder="Referrals / Follow-up"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.referralsFollowup}
                  onChange={updatePatientCase("referralsFollowup")}
                />
              </div>
            </div>

            {/* 13. Patient Preferences & Goals */}
            <div className="mb-6">
              <h4 className="font-medium text-midnight mb-2">13. Patient Preferences & Goals</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  placeholder="Advance Directives"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.advanceDirectives}
                  onChange={updatePatientCase("advanceDirectives")}
                />
                <input
                  placeholder="Cultural / Religious Considerations"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.culturalConsiderations}
                  onChange={updatePatientCase("culturalConsiderations")}
                />
                <input
                  placeholder="Goals of Care"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.goalsOfCare}
                  onChange={updatePatientCase("goalsOfCare")}
                />
              </div>
            </div>

            {/* 14. AI / Training Notes */}
            <div>
              <h4 className="font-medium text-midnight mb-2">14. AI / Training Notes (Optional)</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  placeholder="Key Risk Factors to Flag"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.riskFactors}
                  onChange={updatePatientCase("riskFactors")}
                />
                <input
                  placeholder="Learner Prompts / Educational Cues"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.learnerPrompts}
                  onChange={updatePatientCase("learnerPrompts")}
                />
                <input
                  placeholder="Communication Style Notes"
                  className="rounded-md border border-neutral-200 p-2"
                  value={patientCase.communicationStyle}
                  onChange={updatePatientCase("communicationStyle")}
                />
              </div>
            </div>
          </div>
          {/* ------------------- پایان Patient Case Profile ------------------- */}

          {/* Attendees */}
          <div className="mb-8 flex flex-col relative">
            <label htmlFor="attendees" className="mb-1 text-sm text-midnight">
              Attendees <span className="text-red-500">*</span>
            </label>
            <div className="flex w-full items-center gap-4">
              <input
                type="email"
                id="attendees"
                name="attendees"
                placeholder="Email"
                value={inputEmail}
                onInput={inputEmailHandler}
                autoComplete="off"
                autoCorrect="off"
                className="w-full rounded-md border border-neutral-200 p-2 text-midnight placeholder-neutral-400 focus:outline-none"
                required
              />
              {showhint ? (
                <div
                  className={
                    "absolute z-50 drop-shadow-lg px-4 py-2 rounded top-18 bg-white cursor-pointer"
                  }
                  onClick={() => {
                    if (searchedUser != null) {
                      setInputEmail((searchedUser as any).email);
                      setShowHint(false);
                    }
                  }}
                >
                  <span>{searchedUser != null ? (searchedUser as any).email : ""}</span>
                </div>
              ) : null}

              <button
                className="rounded-md bg-abyss px-4 py-2 text-white"
                onClick={addEmailBtnHandler}
              >
                Add
              </button>
            </div>

            <ToggleGroup type="single" className="w-full flex flex-col space-y-1">
              {isVisibale &&
                addedUsers.map((item: any, index: number) => (
                  <div key={index} className="mt-3 w-full flex justify-between">
                    <p>{item.email}</p>
                    <div className="flex space-x-4">
                      {((session as any)?.data?.user?.role === Roles.admin) ? (
                        <ToggleGroupItem
                          className="data-[state=on]:bg-sea data-[state=on]:text-white"
                          onClick={() => setSelectedHostId(item.uid)} // یک‌دست با attendees
                          value={item.uid}
                        >
                          Host
                        </ToggleGroupItem>
                      ) : null}
                      <span
                        onClick={() => {
                          setAddedUsers((prev) => prev.filter((_, i) => i !== index));
                        }}
                        className="w-[62.64px] cursor-pointer rounded-md bg-red-500 py-1 text-center text-white"
                      >
                        X
                      </span>
                    </div>
                  </div>
                ))}
            </ToggleGroup>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              onClick={submitHandler}
              className="flex rounded-md bg-gradient-to-b from-sea to-abyss px-14 py-2 text-white md:px-20"
            >
              {isLoading ? (
                <>
                  <svg
                    className="mr-3 h-5 w-5 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  saving...
                </>
              ) : (
                "Save"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
