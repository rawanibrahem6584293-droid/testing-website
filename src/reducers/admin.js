const initialState = {
  CandidatemodalOpened: false,
  CandidateconfirmDirty: false,
  Candidatemode: "Register",
  candidateId: null,
  CandidatesearchText: "",
  candidateTableLoadingStatus: false,
  candidateEditFormLoadingStatus: false,
  candidateTableData: [],
  candidatedetails: {},
  candidateSkillsTableData: [],
  
  TrainermodalOpened: false,
  TrainerconfirmDirty: false,
  Trainermode: "Register",
  trainerId: null,
  TrainersearchText: "",
  trainerTableLoadingStatus: false,
  trainerEditFormLoadingStatus: false,
  trainerTableData: [],
  trainerdetails: {},

  AdminmodalOpened: false,
  AdminconfirmDirty: false,
  Adminmode: "Register",
  adminId: null,
  AdminsearchText: "",
  adminTableLoadingStatus: false,
  adminEditFormLoadingStatus: false,
  adminTableData: [],
  admindetails: {},

  questionTypeTableData: [],
  programmingLanguagesTableData: [],
  QuestionTypemodalOpened: false,
  QuestionTypeconfirmDirty: false,
  QuestionTypemode: "New Question Type",
  QuestionTypeId: null,
  QuestionTypesearchText: "",
  QuestionTypeTableLoading: false,
  ProgrammingLanguagesTableLoading: false,
  questionTypeDetails: {},
  questionDifficultyTableData: [],
  QuestionDifficultymodalOpened: false,
  QuestionDifficultyconfirmDirty: false,
  QuestionDifficultymode: "New Question Difficulty",
  QuestionDifficultyId: null,
  QuestionDifficultysearchText: "",
  QuestionDifficultyTableLoading: false,
  questionDifficultyDetails: {},
  questionSkillsTableData: [],
  QuestionSkillsTableLoading: false,
  questionTagsTableData: [],
  QuestionTagsTableLoading: false,

  skillTableData: [],
  skillStatisticsTableData: [],
  SkillmodalOpened: false,
  SkillconfirmDirty: false,
  Skillmode: "New Skill",
  SkillId: null,
  SkillsearchText: "",
  SkillTableLoading: false,
  skillDetails: {},

  dtypeTableData: [],
  DTypemodalOpened: false,
  DTypeconfirmDirty: false,
  DTypemode: "New DType",
  DTypeId: null,
  DTypesearchText: "",
  DTypeTableLoading: false,
  dtypeDetails: {},

  positionTableData: [],
  PositionmodalOpened: false,
  PositionconfirmDirty: false,
  Positionmode: "New Position",
  PositionId: null,
  PositionsearchText: "",
  PositionTableLoading: false,
  positionDetails: {},

  TemplateTableData: [],
  TemplatemodalOpened: false,
  TemplateconfirmDirty: false,
  Templatemode: "New Template",
  TemplateId: null,
  TemplatesearchText: "",
  TemplateTableLoading: false,
  templateDetails: {},
};

export default (state = initialState, action) => {
  switch (action.type) {
    case "CHANGE_CANDIDATE_MODAL_STATE":
      return {
        ...state,
        CandidatemodalOpened: action.payload1,
        candidateId: action.payload2,
        Candidatemode: action.payload3,
        candidatedetails: action.payload4,
      };
    case "CHANGE_CANDIDATE_FORM_CONFIRMDIRTY":
      return {
        ...state,
        CandidateconfirmDirty: action.payload,
      };
    case "CHANGE_CANDIDATE_SEARCH_TEXT":
      return {
        ...state,
        CandidatesearchText: action.payload,
      };
    case "CHANGE_CANDIDATE_TABLE_LOADING_STATUS":
      return {
        ...state,
        candidateTableLoadingStatus: action.payload1,
        candidateTableData: action.payload2,
      };

    case "CHANGE_TRAINER_MODAL_STATE":
      return {
        ...state,
        TrainermodalOpened: action.payload1,
        trainerId: action.payload2,
        Trainermode: action.payload3,
        trainerdetails: action.payload4,
      };
    case "CHANGE_TRAINER_FORM_CONFIRMDIRTY":
      return {
        ...state,
        TrainerconfirmDirty: action.payload,
      };
    case "CHANGE_TRAINER_SEARCH_TEXT":
      return {
        ...state,
        TrainersearchText: action.payload,
      };
    case "CHANGE_TRAINER_TABLE_LOADING_STATUS":
      return {
        ...state,
        trainerTableLoadingStatus: action.payload1,
        trainerTableData: action.payload2,
      };

    case "CHANGE_ADMIN_MODAL_STATE":
      return {
        ...state,
        AdminmodalOpened: action.payload1,
        adminId: action.payload2,
        Adminmode: action.payload3,
        admindetails: action.payload4,
      };
    case "CHANGE_ADMIN_FORM_CONFIRMDIRTY":
      return {
        ...state,
        AdminconfirmDirty: action.payload,
      };
    case "CHANGE_ADMIN_SEARCH_TEXT":
      return {
        ...state,
        AdminsearchText: action.payload,
      };
    case "CHANGE_ADMIN_TABLE_LOADING_STATUS":
      return {
        ...state,
        adminTableLoadingStatus: action.payload1,
        adminTableData: action.payload2,
      };

    case "CHANGE_QUESTIONTYPE_MODAL_STATE":
      return {
        ...state,
        QuestionTypemodalOpened: action.payload1,
        QuestionTypeId: action.payload2,
        QuestionTypemode: action.payload3,
        questionTypeDetails: action.payload4,
      };
    case "CHANGE_QUESTIONTYPE_FORM_CONFIRMDIRTY":
      return {
        ...state,
        QuestionTypeconfirmDirty: action.payload,
      };
    case "CHANGE_QUESTIONTYPE_SEARCH_TEXT":
      return {
        ...state,
        QuestionTypesearchText: action.payload,
      };
    case "CHANGE_QUESTIONTYPE_TABLE_LOADING_STATUS":
      return {
        ...state,
        QuestionTypeTableLoading: action.payload1,
        questionTypeTableData: action.payload2,
      };
    case "CHANGE_PROGRAMMINGLANGUAGES_TABLE_LOADING_STATUS":
      return {
        ...state,
        ProgrammingLanguagesTableLoading: action.payload1,
        programmingLanguagesTableData: action.payload2,
      };
    case "CHANGE_QUESTIONDIFFICULTY_MODAL_STATE":
      return {
        ...state,
        QuestionDifficultymodalOpened: action.payload1,
        QuestionDifficultyId: action.payload2,
        QuestionDifficultymode: action.payload3,
        questionDifficultyDetails: action.payload4,
      };
    case "CHANGE_QUESTIONDIFFICULTY_FORM_CONFIRMDIRTY":
      return {
        ...state,
        QuestionDifficultyconfirmDirty: action.payload,
      };
    case "CHANGE_QUESTIONDIFFICULTY_SEARCH_TEXT":
      return {
        ...state,
        QuestionDifficultysearchText: action.payload,
      };
    case "CHANGE_QUESTIONDIFFICULTY_TABLE_LOADING_STATUS":
      return {
        ...state,
        QuestionDifficultyTableLoading: action.payload1,
        questionDifficultyTableData: action.payload2,
      };

    case "CHANGE_SKILL_MODAL_STATE":
      return {
        ...state,
        SkillmodalOpened: action.payload1,
        SkillId: action.payload2,
        Skillmode: action.payload3,
        skillDetails: action.payload4,
      };
    case "CHANGE_SKILL_FORM_CONFIRMDIRTY":
      return {
        ...state,
        SkillconfirmDirty: action.payload,
      };
    case "CHANGE_SKILL_SEARCH_TEXT":
      return {
        ...state,
        SkillsearchText: action.payload,
      };
    case "CHANGE_SKILL_TABLE_LOADING_STATUS":
      return {
        ...state,
        SkillTableLoading: action.payload1,
        skillTableData: action.payload2,
      };
    case "CHANGE_TAG_MODAL_STATE":
      return {
        ...state,
        TagmodalOpened: action.payload1,
        TagId: action.payload2,
        Tagmode: action.payload3,
        tagDetails: action.payload4,
      };
    case "CHANGE_TAG_FORM_CONFIRMDIRTY":
      return {
        ...state,
        TagconfirmDirty: action.payload,
      };
    case "CHANGE_TAG_SEARCH_TEXT":
      return {
        ...state,
        TagsearchText: action.payload,
      };
    case "CHANGE_TAG_TABLE_LOADING_STATUS":
      return {
        ...state,
        TagTableLoading: action.payload1,
        tagTableData: action.payload2,
      };

    case "CHANGE_DTYPE_MODAL_STATE":
      return {
        ...state,
        DTypemodalOpened: action.payload1,
        DTypeId: action.payload2,
        DTypemode: action.payload3,
        dtypeDetails: action.payload4,
      };
    case "CHANGE_DTYPE_FORM_CONFIRMDIRTY":
      return {
        ...state,
        DTypeconfirmDirty: action.payload,
      };
    case "CHANGE_DTYPE_SEARCH_TEXT":
      return {
        ...state,
        DTypesearchText: action.payload,
      };
    case "CHANGE_DTYPE_TABLE_LOADING_STATUS":
      return {
        ...state,
        DTypeTableLoading: action.payload1,
        dtypeTableData: action.payload2,
      };

    case "CHANGE_PROGRAMMING_LANGUAGE_MODAL_STATE":
      return {
        ...state,
        Programming_LanguagemodalOpened: action.payload1,
        Programming_LanguageId: action.payload2,
        Programming_Languagemode: action.payload3,
        programming_languageDetails: action.payload4,
      };
    case "CHANGE_PROGRAMMING_LANGUAGE_FORM_CONFIRMDIRTY":
      return {
        ...state,
        Programming_LanguageconfirmDirty: action.payload,
      };
    case "CHANGE_PROGRAMMING_LANGUAGE_SEARCH_TEXT":
      return {
        ...state,
        Programming_LanguagesearchText: action.payload,
      };
    case "CHANGE_PROGRAMMING_LANGUAGE_TABLE_LOADING_STATUS":
      return {
        ...state,
        Programming_LanguageTableLoading: action.payload1,
        programming_languageTableData: action.payload2,
      };

    case "CHANGE_POSITION_MODAL_STATE":
      return {
        ...state,
        PositionmodalOpened: action.payload1,
        PositionId: action.payload2,
        Positionmode: action.payload3,
        positionDetails: action.payload4,
      };
    case "CHANGE_POSITION_FORM_CONFIRMDIRTY":
      return {
        ...state,
        PositionconfirmDirty: action.payload,
      };
    case "CHANGE_POSITION_SEARCH_TEXT":
      return {
        ...state,
        PositionsearchText: action.payload,
      };
    case "CHANGE_POSITION_TABLE_LOADING_STATUS":
      return {
        ...state,
        PositionTableLoading: action.payload1,
        positionTableData: action.payload2,
      };
    case "CHANGE_TEMPLATE_MODAL_STATE":
      return {
        ...state,
        TemplatemodalOpened: action.payload1,
        TemplateId: action.payload2,
        Templatemode: action.payload3,
        templateDetails: action.payload4,
      };
    case "CHANGE_TEMPLATE_FORM_CONFIRMDIRTY":
      return {
        ...state,
        TemplateconfirmDirty: action.payload,
      };
    case "CHANGE_TEMPLATE_SEARCH_TEXT":
      return {
        ...state,
        TemplatesearchText: action.payload,
      };
    case "CHANGE_TEMPLATES_TABLE_LOADING_STATUS":
      return {
        ...state,
        TemplatesTableLoading: action.payload1,
        TemplateTableData: action.payload2,
      };
    case "CHANGE_QUESTIONSKILLS_TABLE_LOADING_STATUS":
      return {
        ...state,
        QuestionSkillsTableLoading: action.payload1,
        questionSkillsTableData: action.payload2,
      };
    case "CHANGE_QUESTIONTAGS_TABLE_LOADING_STATUS":
      return {
        ...state,
        QuestionTagsTableLoading: action.payload1,
        questionTagsTableData: action.payload2,
      };
    case "CHANGE_SKILLS_STATISTICS_TABLE_LOADING_STATUS":
      return {
        ...state,
        SkillTableLoading: action.payload1,
        skillStatisticsTableData: action.payload2,
      };
    case "CHANGE_CANDIDATES_SKILLS_TABLE_LOADING_STATUS":
      return {
        ...state,
        candidateTableLoadingStatus: action.payload1,
        candidateSkillsTableData: action.payload2,
      };	  
    default:
      return state;
  }
};
