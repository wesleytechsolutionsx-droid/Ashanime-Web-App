import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home/Home";
import SearchResults from "./components/SearchResults/SearchResults";
import Bookmarks from "./components/Bookmarks/Bookmarks";
import Notification from "./components/Shared/Notification";
import { fetchUserDataById, RootState, useAppDispatch } from "./redux/store";
import { useSelector } from "react-redux";
import { onValue, ref } from "firebase/database";
import { setBookmarks } from "./redux/search-slice";
import { db } from "./firebase/Firebase";
import { useEffect } from "react";

function App() {
  const dispatch = useAppDispatch();

  const uid = useSelector((state: any) => state.google.profileObject?.uid);
  useEffect(() => {
    if (!uid) return;

    dispatch(fetchUserDataById(uid));
    return onValue(ref(db, `users/${uid}/bookmarks`), (snapshot) => {
      const data = snapshot.val();
      if (data !== null) {
        dispatch(setBookmarks(data));
      }
    });
  }, [dispatch, uid]);

  const notificationReducer = useSelector(
    (state: RootState) => state.notification
  );
  const { show } = notificationReducer.notification;

  return (
    <div className=" flex justify-center">
      <div className=" w-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/register" element={<Navigate to="/home" replace />} />
          <Route path="/login" element={<Navigate to="/home" replace />} />
          <Route
            path="/forgot-password"
            element={<Navigate to="/home" replace />}
          />
          <Route path={"/search-results"} element={<SearchResults />} />
          <Route path={"/genres"} element={<SearchResults />} />
          <Route path={"/bookmarks"} element={<Bookmarks />} />
        </Routes>
        {show && <Notification />}
      </div>
    </div>
  );
}

export default App;
