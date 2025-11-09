import { all } from 'redux-saga/effects'
import jobCopilotSagas from './sagas'

export default function* rootSaga() {
    yield all([
        jobCopilotSagas()
    ])
}