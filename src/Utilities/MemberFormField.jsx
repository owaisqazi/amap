const merchant = [
  { label: "Stripe", value: "stripe" },
  { label: "Paypal", value: "paypal" },
];
const method_of_communication = [
  { label: "Call", value: "Call" },
  { label: "Text", value: "Text" },
  { label: "Email", value: "Email" },
  { label: "No Preference", value: "No preference" },
];
const relation = [
  { label: "Sister", value: "Sister" },
  { label: "Brother", value: "Brother" },
];
const registered_voter = [
  { label: "Yes", value: "Yes" },
  { label: "No", value: "No" },
];
const currently_enrolled = [
  { label: "Yes", value: "Yes" },
  { label: "No", value: "No" },
];
const employed = [
  { label: "Yes", value: "Yes" },
  { label: "No", value: "No" },
  { label: "Retired", value: "Retired" },
];
const voting_member = [
  { label: "Voting Member", value: "Voting Member" },
  { label: "Non-Voting Member", value: "Non-Voting Member" },
];
const how_many_committee_meeting = [
  { label: "At least 1", value: "At least 1" },
  {
    label: "At least 1 per quarter (every 90 days)",
    value: "At least 1 per quarter (every 90 days)",
  },
  { label: "At least 1 per month", value: "At least 1 per month" },
];
const general_assembly_meetings = [
  { label: "None", value: "None" },
  { label: "At least 2", value: "At least 2" },
  {
    label: "1 per quarter (every 90 days)",
    value: "1 per quarter (every 90 days)",
  },
];
const uplifting_acts_and_progress_civic_engagements = [
  { label: "None", value: "None" },
  { label: "At least 1", value: "At least 1" },
  {
    label: "1 per quarter (every 90 days)",
    value: "1 per quarter (every 90 days)",
  },
  { label: "1 every 6 months", value: "1 every 6 months" },
];
const attending_the_annual_convention = [
  { label: "No", value: "No" },
  { label: "At least 1", value: "At least 1" },
  { label: "Both", value: "Both" },
];
const collaborative_and_cooperative_work = [
  { label: "$10 Monthly", value: "$10 Monthly" },
  { label: "$25 Monthly", value: "$25 Monthly" },
  { label: "$50 Monthly", value: "$50 Monthly" },
  {
    label: "145 quarterly (Saves $20 per year)",
    value: "145 quarterly (Saves $20 per year)",
  },
  {
    label: "$280 Bi-Annually( Saves $40 per year)",
    value: "$280 Bi-Annually( Saves $40 per year)",
  },
  {
    label: "$500 Annually (SAVES $100 Per Year)",
    value: "$500 Annually (SAVES $100 Per Year)",
  },
];
export const data = [
  { required: true, key: "email", name: "Email", type: "text" },
  {
    required: true,
    key: "relation",
    name: "Relation",
    type: "radio",
    option: relation,
  },
  { required: true, key: "first_name", name: "First Name", type: "text" },
  { required: true, key: "last_name", name: "Last Name", type: "text" },
  { required: true, key: "phone_number", name: "phone Number", type: "text" },
  {
    required: true,
    key: "birthday",
    name: "Birthdate (for Demographic purposes)",
    type: "date",
  },
  {
    required: true,
    key: "address",
    name: "Address (without city, state and zip)- for organizational, Jurisdictional and Representative purposes. ",
    type: "textarea",
  },
  { required: true, key: "city", name: "City", type: "text" },
  {
    required: true,
    key: "state",
    name: "State",
    type: "text",
  },
  {
    required: true,
    key: "country",
    name: "Country",
    type: "text",
  },
  {
    required: true,
    key: "zipcode",
    name: "Zip Code",
    type: "text",
  },
  {
    required: true,
    key: "method_of_communication",
    name: "What is your preferred method of communication?",
    type: "radio",
    option: method_of_communication,
  },
  {
    required: true,
    key: "registered_voter",
    name: "Are you a registered voter?",
    type: "radio",
    option: registered_voter,
  },
  {
    required: true,
    key: "what_state",
    name: "If yes, what state?",
    type: "text",
  },
  {
    required: true,
    key: "in_what_county",
    name: "If registered to vote, in what County?",
    type: "text",
  },
  {
    required: true,
    key: "education_completed",
    name: "Is youth participation by invite only, referral or open to community members?",
    type: "text",
  },
  {
    required: true,
    key: "degree_or_other_certification",
    name: "Degree or other Certification, License or Professional Credentials earned? (If none type N/A)",
    type: "text",
  },
  {
    required: true,
    key: "currently_enrolled",
    name: "Are you currently enrolled in an educational institution?",
    type: "radio",
    option: currently_enrolled,
  },
  {
    required: true,
    key: "scholastic_subject",
    name: "If yes, what is your scholastic or subject matter area of focus?",
    type: "text",
  },
  {
    required: true,
    key: "employed",
    name: "Employed? (Self Employed or otherwise generating regular income)",
    type: "radio",
    option: employed,
  },
  {
    required: true,
    key: "in_what_field_or_industry",
    name: "If yes, in what field or industry? What do you do for a living?",
    type: "text",
  },
  {
    required: true,
    key: "industry_occupation",
    name: "If yes, how long have you been in your industry or occupation? If retired, how long were you in your industry?",
    type: "text",
  },
  {
    required: true,
    key: "currently_engaged",
    type: "text",
    name: "What are some areas of progress you are currently engaged in for enhancing the quality of life for Moorish-Americans and the Moorish Science Temple of America?",
  },
  {
    required: true,
    key: "should_focus_on_for_enhancing",
    type: "text",
    name: "What are some areas of progress you think we should focus on for enhancing the quality of life for Moorish-Americans and the Moorish Science Temple of America?",
  },
  {
    required: true,
    key: "voting_member",
    type: "radio",
    option: voting_member,
    name: "As an Allied Member, would you like to be able to contribute to the direction of The Alliance as a “Voting Member” or will you be content attending meetings as a “Non-Voting Member”?",
  },
  {
    required: true,
    key: "how_many_committee_meeting",
    type: "radio",
    option: how_many_committee_meeting,
    name: "As an Allied Member, how many committee meetings, classes, or info sessions etc. per year would you be able to commit to? (This includes your initial AMAP Intro Info session.) but not The Annual Convention of Allies for Moorish-American Progress OR State of The Alliance Address.",
  },
  {
    required: true,
    key: "general_assembly_meetings",
    type: "radio",
    option: general_assembly_meetings,
    name: "As an Allied Member, how many General Assembly Meetings per year would you be able to commit to? (These are formal meetings of all of the Allies to conduct the business of the Alliance ) (Annual Convention of Allies for Moorish-American Progress and State of The Alliance Address not Included)",
  },
  {
    required: true,
    key: "uplifting_acts_and_progress_civic_engagements",
    type: "radio",
    option: uplifting_acts_and_progress_civic_engagements,
    name: "As an Allied Member, how many Uplifting Acts and Progress Civic Engagements per year would you be able to commit to? ",
  },
  {
    required: true,
    key: "attending_the_annual_convention",
    type: "radio",
    option: attending_the_annual_convention,
    name: "As an Allied Member, are you able to commit to Attending The Annual Convention of Allies for Moorish-American Progress OR The State of The Alliance Address? (In person or via Zoom)",
  },
  {
    required: true,
    key: "collaborative_and_cooperative_work",
    type: "radio",
    option: collaborative_and_cooperative_work,
    name: "As an Allied Member, bearing in mind that our ability to function beyond an idea requires, not only, collaborative and cooperative work, but also, economic and financial strength and independence; what level of financial subscription does your charitable budget allow?",
  },
  // {
  //   required: true,
  //   key: "paymnent_screenshot",
  //   type: "file",
  //   name: "After reviewing your responses from this section and varied expectations and benefits of membership within the membership levels and support tiers pamphlet, remit your initial Membership dues payment to The Alliance Treasury via The Alliance Cashapp Account at $AMAPFund, include your selected membership level, the month for which you are paying dues in the memo section, take a screenshot of the “payment Sent” screen or receipt and return here to upload the screenshot to activate your membership.",
  // },
  {
    required: true,
    key: "merchant",
    name: "Select Your Favourite Payment Merchant",
    type: "radio",
    option: merchant,
  },
];
