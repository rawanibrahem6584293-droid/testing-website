const initialState = {
  NewQuestionmodalOpened: false,
  AllQuestionconfirmDirty: false,
  QuestionsearchText: "",
  QuestionTableLoading: false,
  QuestionTableData: [],

  NewTestmodalOpened: false,
  AllTestconfirmDirty: false,
  TestsearchText: "",
  TestTableLoading: false,
  TestTableData: [],
  dTypeTableData: [],
  DTypeTableLoading: false,
  selectedSubjects: [],
  selectedQuestionType: [],
  selectedProgrammingLanguages: [],
  selectedTimeComplexity: [],
  selectedQuestionDifficulty: [],
  selectedSkill: [],
  selectedTag: [],
  TimeComplexityTableData: [],
  selectedPosition: [],
  QuestionFormData: {},
  fifthoptioAddButtonVisible: true,
  //  TestTableLoading: false,
  //  TestTableData: [],
  DataActiveTestDetails: {
    testDetailsId: null,
    testquestions: [],
  },
};

export default (state = initialState, action) => {
  switch (action.type) {
    case "CHANGE_QUESTION_MODAL_STATE":
      return {
        ...state,
        NewQuestionmodalOpened: action.payload1,
      };
    case "CHANGE_QUESTION_FORM_CONFIRMDIRTY":
      return {
        ...state,
        AllQuestionconfirmDirty: action.payload,
      };
    case "CHANGE_DTYPE_TABLE_LOADING_STATUS":
      return {
        ...state,
        DTypeTableLoading: action.payload1,
        dTypeTableData: action.payload2,
      };
    case "CHANGE_QUESTION_SEARCH_TEXT":
      return {
        ...state,
        QuestionsearchText: action.payload,
      };
    case "CHANGE_QUESTION_TABLE_LOADING_STATUS":
      return {
        ...state,
        QuestionTableLoading: action.payload1,
        QuestionTableData: action.payload2,
      };
    case "CHANGE_TEST_MODAL_STATE":
      return {
        ...state,
        NewTestmodalOpened: action.payload1,
      };
    case "CHANGE_TEST_FORM_CONFIRMDIRTY":
      return {
        ...state,
        AllTestconfirmDirty: action.payload,
      };
    case "CHANGE_TEST_SEARCH_TEXT":
      return {
        ...state,
        TestsearchText: action.payload,
      };
    case "CHANGE_TEST_TABLE_LOADING_STATUS":
      return {
        ...state,
        TestTableLoading: action.payload1,
        TestTableData: action.payload2,
      };

    case "ADD_FIFTH_OPTION":
      return {
        ...state,
        QuestionFormData: {
          ...state.QuestionFormData,
          options: [
            ...state.QuestionFormData.options,
            {
              image: null,
              body: null,
              isAnswer: false,
            },
          ],
        },
        fifthoptioAddButtonVisible: false,
      };
    case "CHANGE_SELECTED_QUESTIONTYPE":
      return {
        ...state,
        selectedQuestionType: action.payload,
      };
    case "CHANGE_PROGRAMMINGLANGUAGES_TABLE_LOADING_STATUS":
      return {
        ...state,
        selectedProgrammingLanguages: action.payload2,
      };
    case "CHANGE_TIMECOMPLEXITIES_TABLE_LOADING_STATUS":
      return {
        ...state,
        selectedTimeComplexity: action.payload2,
      };
    case "CHANGE_QUESTIONDIFFICULTY_TABLE_LOADING_STATUS":
      return {
        ...state,
        selectedQuestionDifficulty: action.payload2,
      };
    case "CHANGE_SKILL_TABLE_LOADING_STATUS":
      return {
        ...state,
        selectedSkill: action.payload2,
      };
    case "CHANGE_TAG_TABLE_LOADING_STATUS":
      return {
        ...state,
        selectedTag: action.payload2,
      };
    case "CHANGE_SELECTED_POSITION":
      return {
        ...state,
        selectedPosition: action.payload,
      };
    case "CHANGE_QUESTION_FORM_DATA":
      return {
        ...state,
        QuestionFormData: action.payload,
      };
    case "CHANGE_TEST_DETAILS_MODAL_STATE":
      return {
        ...state,
        TestDetailsmodalOpened: action.payload1,
        DataActiveTestDetails: {
          ...state.DataActiveTestDetails,
          testDetailsId: action.payload2,
        },
      };

    case "CHANGE_CURRENT_ACTIVE_TEST_QUESTION":
      return {
        ...state,
        DataActiveTestDetails: {
          ...state.DataActiveTestDetails,
          testquestions: action.payload,
        },
      };
    default:
      return state;
  }
};
