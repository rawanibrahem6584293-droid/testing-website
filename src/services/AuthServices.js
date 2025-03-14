import apis from "./Apis";
import { Get, Post } from "./axiosCall";

class AuthService {
  constructor() {
    this.token = null;
    console.log(apis.BASE);
    console.log(apis.BASE_LOCAL_URL);
  }

  retriveToken = () => {
    return localStorage.getItem("Token");
  };
  getUser = () => {
    const userStr = localStorage.getItem("Token");
    if (userStr) return JSON.parse(userStr);
    else return null;
  };

  storeToken = (t) => {
    localStorage.setItem("Token", t);
  };

  deleteToken = () => {
    localStorage.removeItem("Token");
  };

  LoginAuth = (u, p) => {
    const form_data = new FormData();
    const grant_type = "password";
    var username = u;
    var password = p;
    const item = { grant_type, username, password };
    for (const key in item) {
      form_data.append(key, item[key]);
    }
    return Post({
      url: apis.LOGIN,
      data: form_data,
    });
  };

  FetchAuth = (t) => {
    return Get({
      url: apis.GETDETAILSUSER,
      params: {
        Token: t,
      },
    });
  };
}

export default new AuthService();
