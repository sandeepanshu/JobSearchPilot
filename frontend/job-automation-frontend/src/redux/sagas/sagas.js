import { call, put, takeEvery } from "redux-saga/effects";
import { AppConstants } from "../../Appconstants";
import { jwtDecode } from "jwt-decode";

function getApiWorker(endpoint) {
  const url = process.env.REACT_APP_API_URL + "/" + endpoint;
  console.log(process.env.REACT_APP_API_URL);
  return fetch(url, {
    headers: new Headers({
      "Content-Type": "application/json",
      Accept: "application/json",
    }),
    method: AppConstants.API_METHOD.GET,
  }).then((response) => {
    if (!response.ok) {
      const error = new Error(response.statusText);
      throw error;
    }
    return response.json();
  });
}

function postApiWorker(endpoint, requestBody, isMultipart = false) {
  const url = process.env.REACT_APP_API_URL + "/" + endpoint;

  // No need to manually set 'Content-Type' for multipart
  const headers = isMultipart
    ? {} // Browser will set it automatically for FormData
    : {
        "Content-Type": "application/json",
        Accept: "application/json",
      };

  // Prepare body conditionally based on isMultipart
  const body = isMultipart ? requestBody : JSON.stringify(requestBody);

  return fetch(url, {
    headers: new Headers(headers),
    method: AppConstants.API_METHOD.POST,
    body: body,
  }).then((response) => {
    if (response.status === 409) {
      return response.json().then((errorResponse) => {
        const conflictError = new Error(
          errorResponse.message ||
            "Conflict: Resource already exists or another conflict occurred."
        );
        conflictError.status = 409;
        conflictError.message = errorResponse.message;
        throw conflictError;
      });
    }

    if (!response.ok) {
      const error = new Error(`Error: ${response.statusText}`);
      error.status = response.status;
      throw error;
    }

    return response.json();
  });
}

function* login(requestBody) {
  try {
    const response = yield call(
      postApiWorker,
      "authentication/login",
      requestBody.payload
    );
    yield put({
      type: LOGIN_USER_SUCCESS,
      payload: {
        responseData: {
          email: requestBody.payload.email,
          message: response.message,
          token: response.token,
          id: jwtDecode(response.token).userId,
          companyId: jwtDecode(response.token).companyId,
          username: jwtDecode(response.token).username,
          companyName: jwtDecode(response.token).companyName,
        },
      },
    });
  } catch (error) {
    yield put({ type: LOGIN_USER_FAILED, payload: { error: error } });
  }
}

function* signupUser(requestBody) {
  try {
    const response = yield call(
      postApiWorker,
      "authentication/signup",
      requestBody.payload
    );
    console.log(response);
    yield put({
      type: SIGNUP_USER_SUCCESS,
      payload: { responseData: response },
    });
  } catch (error) {
    yield put({ type: SIGNUP_USER_FAILED, payload: { error: error } });
  }
}

function* jobcopilotSagas() {
  yield takeEvery(LOGIN_USER, login);
  yield takeEvery(SIGNUP_USER, signupUser);
  yield takeEvery(FORGOT_PASSWORD, forgotPassword);
  yield takeEvery(RESET_PASSWORD, resetPassword);
}

export default jobcopilotSagas;
