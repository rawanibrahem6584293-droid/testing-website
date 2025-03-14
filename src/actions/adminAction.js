import apis from "../services/Apis";
import Alert from '../common/alert';
//import Alert from "../components/common/alert";
import { SecureGet } from "../services/axiosCall";

export const ChangeTrainerModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_TRAINER_DETAILS}/${d2}`,
    })
      .then((response) => {
        console.log(response);
        if (response.data != null) {
          dispatch({
            type: "CHANGE_TRAINER_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: {
              firstname: response.data.first_name,
              surname: response.data.surname,
              email: response.data.email,
            },
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    dispatch({
      type: "CHANGE_TRAINER_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        name: null,
        emailid: null,
        contact: null,
        prefix: null,
        password: null,
        confirmpassword: null,
      },
    });
  }
};

export const ChangeTrainerConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TRAINER_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeTrainerSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TRAINER_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeTrainerTableData = () => (dispatch) => {
  dispatch({
    type: "CHANGE_TRAINER_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_TRAINER}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_TRAINER_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_TRAINER_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_TRAINER_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

//////////////////////////////////

export const ChangeAdminModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_ADMIN_DETAILS}/${d2}`,
    })
      .then((response) => {
        console.log(response);
        if (response.data != null) {
          dispatch({
            type: "CHANGE_ADMIN_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: {
              firstname: response.data.first_name,
              surname: response.data.surname,
              email: response.data.email,
            },
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    dispatch({
      type: "CHANGE_ADMIN_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        name: null,
        emailid: null,
        contact: null,
        prefix: null,
        password: null,
        confirmpassword: null,
      },
    });
  }
};

export const ChangeAdminConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_ADMIN_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeAdminSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_ADMIN_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeAdminTableData = () => (dispatch) => {
  dispatch({
    type: "CHANGE_ADMIN_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_ADMIN}`,
  })
    .then((response) => {
      debugger;
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_ADMIN_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_ADMIN_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_ADMIN_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

/////////////////////////////////

export const ChangeCandidateModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_CANDIDATE_DETAILS}/${d2}`,
    })
      .then((response) => {
        console.log(response);
        if (response.data != null) {
          dispatch({
            type: "CHANGE_CANDIDATE_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: {
              name: response.data.name,
            },
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    dispatch({
      type: "CHANGE_CANDIDATE_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        name: null,
        email: null,
      },
    });
  }
};

export const ChangeCandidateSkillsModalState = () => (dispatch) => {
  dispatch({
    type: "CHANGE_CANDIDATES_SKILLS_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
    SecureGet({
      url: `${apis.GET_ALL_CANDIDATE_SKILLS}`,
    })
      .then((response) => {
        console.log(response);
        if (response.data != null) {
          dispatch({
            type: "CHANGE_CANDIDATES_SKILLS_TABLE_LOADING_STATUS",
            payload1: true,
            payload2: response.data.results,
            payload3: "Save Changes",
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  
};


export const ChangeCandidateConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_CANDIDATE_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeCandidateSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_CANDIDATE_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeCandidateTableData = () => (dispatch) => {
  dispatch({
    type: "CHANGE_CANDIDATE_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_CANDIDATE}`,
  })
    .then((response) => {
      console.log(response);

      if (response.data != null) {
        dispatch({
          type: "CHANGE_CANDIDATE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_CANDIDATE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_CANDIDATE_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};
/////////////////////////////////

export const ChangeQuestionTypeModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_QUESTIONTYPE_DETAILS}/${d2}`,
    })
      .then((response) => {
        debugger;
        if (response.data != null) {
          dispatch({
            type: "CHANGE_QUESTIONTYPE_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: response.data,
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    debugger;
    dispatch({
      type: "CHANGE_QUESTIONTYPE_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        topic: null,
      },
    });
  }
};

export const ChangeQuestionTypeConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTIONTYPE_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeQuestionTypeSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTIONTYPE_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeQuestionTypeTableData = (d) => (dispatch) => {
  console.log("fetchng question types");
  dispatch({
    type: "CHANGE_QUESTIONTYPE_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_QUESTION_TYPE}`,
  })
    .then((response) => {
      console.log(response);

      if (response.data != null) {
        dispatch({
          type: "CHANGE_QUESTIONTYPE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_QUESTIONTYPE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_QUESTIONTYPE_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeProgrammingLanguageTableData = (d) => (dispatch) => {
  console.log("fetchng programming Languages");
  dispatch({
    type: "CHANGE_PROGRAMMINGLANGUAGES_TABLE_LOADING_STATUS",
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

export const ChangeQuestionDifficultyModalState =
  (d1, d2, d3) => (dispatch) => {
    if (d3 === "Save Changes") {
      SecureGet({
        url: `${apis.GET_SINGLE_QUESTIONDIFFICULTY_DETAILS}/${d2}`,
      })
        .then((response) => {
          debugger;
          if (response.data != null) {
            dispatch({
              type: "CHANGE_QUESTIONDIFFICULTY_MODAL_STATE",
              payload1: true,
              payload2: d2,
              payload3: "Save Changes",
              payload4: response.data,
            });
          } else {
            return Alert("warning", "Warning!", response.data.message);
          }
        })
        .catch((error) => {
          return Alert("error", "Error!", "Server Error");
        });
    } else {
      debugger;
      dispatch({
        type: "CHANGE_QUESTIONDIFFICULTY_MODAL_STATE",
        payload1: d1,
        payload2: d2,
        payload3: d3,
        payload4: {
          topic: null,
        },
      });
    }
  };

export const ChangeQuestionDifficultyConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTIONDIFFICULTY_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeQuestionDifficultySearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_QUESTIONDIFFICULTY_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeQuestionDifficultyTableData = (d) => (dispatch) => {
  console.log("fetchng question difficulty");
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

export const ChangeQuestionSkillsTableData = (d) => (dispatch) => {
  console.log("fetchng question skills");
  dispatch({
    type: "CHANGE_QUESTIONSKILLS_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_QUESTION_SKILLS}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_QUESTIONSKILLS_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_QUESTIONSKILLS_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_QUESTIONSKILLS_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeQuestionTagsTableData = (d) => (dispatch) => {
  console.log("fetchng question tags");
  dispatch({
    type: "CHANGE_QUESTIONTAGS_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_QUESTION_TAGS}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_QUESTIONTAGS_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_QUESTIONTAGS_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_QUESTIONTAGS_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeSkillModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_SKILL_DETAILS}/${d2}`,
    })
      .then((response) => {
        debugger;
        if (response.data != null) {
          dispatch({
            type: "CHANGE_SKILL_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: response.data,
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    debugger;
    dispatch({
      type: "CHANGE_SKILL_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        topic: null,
      },
    });
  }
};

export const ChangeSkillConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SKILL_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeSkillSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_SKILL_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeSkillTableData = (d) => (dispatch) => {
  console.log("fetchng skills");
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

export const ChangeSkillsStatisticsTableData = (d) => (dispatch) => {
  console.log("fetchng skills");
  dispatch({
    type: "CHANGE_SKILLS_STATISTICS_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_SKILLS_STATISTICS}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_SKILLS_STATISTICS_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_SKILLS_STATISTICS_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_SKILLS_STATISTICS_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};

export const ChangeTagModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_TAG_DETAILS}/${d2}`,
    })
      .then((response) => {
        debugger;
        if (response.data != null) {
          dispatch({
            type: "CHANGE_TAG_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: response.data,
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    debugger;
    dispatch({
      type: "CHANGE_TAG_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        topic: null,
      },
    });
  }
};

export const ChangeTagConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TAG_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeTagSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TAG_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeTagTableData = (d) => (dispatch) => {
  console.log("fetchng tags");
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

export const ChangePositionModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_POSITION_DETAILS}/${d2}`,
    })
      .then((response) => {
        debugger;
        if (response.data != null) {
          dispatch({
            type: "CHANGE_POSITION_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: response.data,
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    debugger;
    dispatch({
      type: "CHANGE_POSITION_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        topic: null,
      },
    });
  }
};

export const ChangePositionConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_POSITION_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangePositionSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_POSITION_SEARCH_TEXT",
    payload: d,
  });
};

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

export const ChangeDTypeModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_DTYPE_DETAILS}/${d2}`,
    })
      .then((response) => {
        debugger;
        if (response.data != null) {
          dispatch({
            type: "CHANGE_DTYPE_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: response.data,
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    debugger;
    dispatch({
      type: "CHANGE_DTYPE_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        topic: null,
      },
    });
  }
};

export const ChangeDTypeConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_DTYPE_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeDTypeSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_DTYPE_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeDTypeTableData = (d) => (dispatch) => {
  console.log("fetchng dtypes");
  dispatch({
    type: "CHANGE_DTYPE_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_DTYPES}`,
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

export const ChangeAllTemplatesModalState = (d1, d2, d3) => (dispatch) => {
  if (d3 === "Save Changes") {
    SecureGet({
      url: `${apis.GET_SINGLE_TEMPLATE_DETAILS}/${d2}`,
    })
      .then((response) => {
        debugger;
        if (response.data != null) {
          dispatch({
            type: "CHANGE_TEMPLATES_MODAL_STATE",
            payload1: true,
            payload2: d2,
            payload3: "Save Changes",
            payload4: response.data,
          });
        } else {
          return Alert("warning", "Warning!", response.data.message);
        }
      })
      .catch((error) => {
        return Alert("error", "Error!", "Server Error");
      });
  } else {
    debugger;
    dispatch({
      type: "CHANGE_TEMPLATES_MODAL_STATE",
      payload1: d1,
      payload2: d2,
      payload3: d3,
      payload4: {
        topic: null,
      },
    });
  }
};

export const ChangeAllTemplatesConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TEMPLATES_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeAllTemplatesSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_TEMPLATES_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeAllTemplatesTableData = (d) => (dispatch) => {
  console.log("fetchng all templates");
  dispatch({
    type: "CHANGE_TEMPLATES_TABLE_LOADING_STATUS",
    payload1: true,
    payload2: [],
  });
  SecureGet({
    url: `${apis.GET_ALL_TEMPLATES}`,
  })
    .then((response) => {
      console.log(response);
      if (response.data != null) {
        dispatch({
          type: "CHANGE_TEMPLATES_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_TEMPLATES_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_TEMPLATES_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};
export const ChangeProgramming_LanguageModalState =
  (d1, d2, d3) => (dispatch) => {
    if (d3 === "Save Changes") {
      SecureGet({
        url: `${apis.GET_SINGLE_PROGRAMMING_LANGUAGE_DETAILS}/${d2}`,
      })
        .then((response) => {
          debugger;
          if (response.data != null) {
            dispatch({
              type: "CHANGE_PROGRAMMING_LANGUAGE_MODAL_STATE",
              payload1: true,
              payload2: d2,
              payload3: "Save Changes",
              payload4: response.data,
            });
          } else {
            return Alert("warning", "Warning!", response.data.message);
          }
        })
        .catch((error) => {
          return Alert("error", "Error!", "Server Error");
        });
    } else {
      debugger;
      dispatch({
        type: "CHANGE_PROGRAMMING_LANGUAGE_MODAL_STATE",
        payload1: d1,
        payload2: d2,
        payload3: d3,
        payload4: {
          topic: null,
        },
      });
    }
  };

export const ChangeProgramming_LanguageConfirmDirty = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_PROGRAMMING_LANGUAGE_FORM_CONFIRMDIRTY",
    payload: d,
  });
};

export const ChangeProgramming_LanguageSearchText = (d) => (dispatch) => {
  dispatch({
    type: "CHANGE_PROGRAMMING_LANGUAGE_SEARCH_TEXT",
    payload: d,
  });
};

export const ChangeProgramming_LanguageTableData = (d) => (dispatch) => {
  console.log("fetchng PROGRAMMING_LANGUAGE");
  dispatch({
    type: "CHANGE_PROGRAMMING_LANGUAGE_TABLE_LOADING_STATUS",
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
          type: "CHANGE_PROGRAMMING_LANGUAGE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: response.data.results,
        });
      } else {
        Alert("error", "Error!", response.data.message);
        dispatch({
          type: "CHANGE_PROGRAMMING_LANGUAGE_TABLE_LOADING_STATUS",
          payload1: false,
          payload2: [],
        });
      }
    })
    .catch((error) => {
      Alert("error", "Error!", "Server Error");
      dispatch({
        type: "CHANGE_PROGRAMMING_LANGUAGE_TABLE_LOADING_STATUS",
        payload1: false,
        payload2: [],
      });
    });
};
