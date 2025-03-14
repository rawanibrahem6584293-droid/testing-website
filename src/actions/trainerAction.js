import apis from "../services/Apis";
import Alert from "../common/alert";
import { SecurePost } from "../services/axiosCall";
import { SecureGet } from "../services/axiosCall";
export const ChangePositionTableData = (d) => (dispatch) => {
  console.log("fetchng positions");
  dispatch({
    type: "CHANGE_POSITION_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_POSITIONS}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_POSITION_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_POSITION_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_POSITION_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};
export const ChangeQuestionModalState = (d1) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTION_MODAL_STATE",
    payload1: d1,
  });
};
export const ChangeDTypeTableData = (d) => (dispatch) => {
  console.log("fetchng function  dtypes");
  dispatch({
    type: "CHANGE_DTYPE_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_DTYPE}`,
  })
    .then((response) => {
      console.log(response);

      if (response.data != null) {
        dispatch({
          type: "CHANGE_DTYPE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_DTYPE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_DTYPE_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};
export const ChangeQuestionConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTION_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeQuestionSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTION_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeQuestionTableData = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTION_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  var qtypelist=[];
  var qtype = 0;
  if (d != null && d != "") {
    qtype = parseInt(d);
  }
  if(qtype!=0)
  {
	  qtypelist.push(qtype);
  }
  SecurePost({
    url: `${apis.GET_ALL_QUESTIONS}`,
    data: qtypelist,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        const results = response.data.results.map((row) => ({
          key: row.id, // I added this line
          title: row.title,
          expected_time: row.expected_time,
          id: row.id,
          question_description: row.question_description,
          answer_explanation: row.answer_explanation,
		  qtype_id:row.qtype_id,
		  qdifficulty_id:row.qdifficulty_id,
		  type:row.type,
		  difficulty:row.difficulty,
		  question_skills:row.question_skills
        }));

        dispatch({
          type: "CHANGE_QUESTION_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_QUESTION_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_QUESTION_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeSelectedSubjects = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SELECTED_SUBJECT",
    payload: d,
  });
};

export const ChangeSelectedQuestionTypes = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SELECTED_QUESTIONTYPE",
    payload: d,
  });
};

export const ChangeSelectedProgrammingLanguages = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SELECTED_PROGRAMMINGLANGUAGES",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_PROGRAMMING_LANGUAGES}`,
  })
    .then((response) => {
      console.log(response);

      if (response.data != null) {
        dispatch({
          type: "CHANGE_PROGRAMMINGLANGUAGES_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_PROGRAMMINGLANGUAGES_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_PROGRAMMINGLANGUAGES_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeSelectedPositions = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SELECTED_POSITION",
    payload: d,
  });
};

export const ChangeQuestionFormData = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTION_FORM_DATA",
    payload: d,
  });
};

export const AddFifthOptionInQuestion = () => (dispatch) => {
  dispatch({
    type: "ADD_FIFTH_OPTION",
  });
};

export const ChangeTestDetailsModalState = (d1, d2) => (dispatch) => {
  dispatch({
    type: "CHANGE_TEST_DETAILS_MODAL_STATE",
    payload1: d1,
    payload2: d2,
  });
};

export const updateQuestiosnActiveTest = (d) => {
  return {
    type: "CHANGE_CURRENT_ACTIVE_TEST_QUESTION",
    payload: d,
  };
};

export const ChangeTestModalState = (d1) => (dispatch) => {
  dispatch({
    type: "CHANGE_TEST_MODAL_STATE",
    payload1: d1,
  });
};

export const ChangeTestConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TEST_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeTestSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TEST_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeTestTableData = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TEST_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  var qtype = 0;
  if (d != null && d != "") {
    qtype = parseInt(d);
  }

  SecureGet({
    url: `${apis.GET_ALL_TESTS}`,
    params: {},
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        const results = response.data.results.map((row) => ({
          key: row.id, // I added this line
          name: row.name,
          duration: row.duration,
          id: row.id,
          deactivate: row.deactivate,
          reload: row.reload,
          start_time: row.start_time,
          end_time: row.end_time,
          retry: row.retry,
          validity: row.validity,
        }));

        dispatch({
          type: "CHANGE_TEST_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_TEST_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_TEST_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeSelectedTimeComplexity = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SELECTED_TIMECOMPLEXITIES",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_TIMECOMPLEXITIES}`,
  })
    .then((response) => {
      console.log(response);

      if (response.data != null) {
        dispatch({
          type: "CHANGE_TIMECOMPLEXITIES_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_TIMECOMPLEXITIES_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_TIMECOMPLEXITIES_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeSelectedQuestionDifficulties = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTIONDIFFICULTY_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_QUESTION_DIFFICULTY}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_QUESTIONDIFFICULTY_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_QUESTIONDIFFICULTY_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_QUESTIONDIFFICULTY_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeSelectedSkills = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SKILL_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_SKILLS}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_SKILL_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_SKILL_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_SKILL_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeSelectedTags = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TAG_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_TAGS}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_TAG_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_TAG_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_TAG_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};
