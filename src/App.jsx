// src/App.jsx
import { Button, HStack, Input, useDisclosure } from "@chakra-ui/react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { SWRConfig } from "swr";
import { QueryParamProvider } from "use-query-params";
import { ReactRouter6Adapter } from "use-query-params/adapters/react-router-6";
import MainLayout from "./layouts/MainLayout";
import { baseUrl } from "./lib/api";
import ProtectedRoute from "./lib/protectedRoute";
import About from "./pages/About";
import Accounts from "./pages/accounts/index";
import Area from "./pages/area/index";
import Cameras from "./pages/cameras";
import CamerasDeatils from "./pages/cameras_details";
import Events from "./pages/events";
import GroupDetails from "./pages/groups/groupDetails";
import Groups from "./pages/groups/index";
import Home from "./pages/Home";
import Live from "./pages/live";
import Login from "./pages/Login";
import Records from "./pages/records";
import Settings from "./pages/settings/index";
import Wall from "./pages/wall";
import Details from './pages/area/details'
import WallDetails from './pages/wall/details'
import { fetcher } from './lib/api'

// const fetcher = (url) =>
//   fetch(baseUrl + url, {
//     headers: {
//       Authorization: 'Bearer ' + localStorage.getItem('token'),
//       "Content-Type": "application/json",
//     },
//   }).then((res) => {
//     if (!res.ok) throw new Error("Network response was not ok");
//     return res.json();
//   });

const App = () => {

  const {
    isOpen: isOpenEditCamera,
    onOpen: onOpenEditCamera,
    onClose: onCloseEditCamera,
  } = useDisclosure();

  return (
    <SWRConfig value={{ fetcher }}>
      <Router>
        <QueryParamProvider adapter={ReactRouter6Adapter}>
          <Routes>
            {/* Pages with sidebar */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <MainLayout title={"داشبورد"}>
                    <Home />
                  </MainLayout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/live"
              element={
                <ProtectedRoute>
                  <MainLayout title={"پخش زنده"}>
                    <Live />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/records"
              element={
                <ProtectedRoute>
                  <MainLayout title={"ضبط ها"}>
                    <Records />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/events"
              element={
                <ProtectedRoute>
                  <MainLayout title={"آخرین رویداد ها"}>
                    <Events />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/wall"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"دیوار ویدئویی"}
                    header={
                      <HStack>
                        {/* <Input />
                  <Button>اضافه کردن دیوار</Button> */}
                      </HStack>
                    }
                  >
                    <Wall />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/wall/:id"
              element={
                <ProtectedRoute>

                  <WallDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="/accounts"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"حساب ها"}
                    header={
                      <HStack>
                        {/* <Input />
                  <Button>اضافه کردن دیوار</Button> */}
                      </HStack>
                    }
                  >
                    <Accounts />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"تنظیمات"}
                    header={
                      <HStack>
                        {/* <Input />
                  <Button>اضافه کردن دیوار</Button> */}
                      </HStack>
                    }
                  >
                    <Settings />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route
              path="/cameras"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"دوربین ها"}
                  >
                    <Cameras />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/groups"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"گروه ها"}
                    header={
                      <HStack
                        w={"100%"}
                        justifyContent={"space-between"}
                      ></HStack>
                    }
                  >
                    <Groups />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/groups/:id"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"Home"}
                    header={
                      <HStack
                        w={"100%"}
                        justifyContent={"space-between"}
                      ></HStack>
                    }
                  >
                    <GroupDetails />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/area"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"منطقه ها"}
                    header={
                      <HStack
                        w={"100%"}
                        justifyContent={"space-between"}
                      ></HStack>
                    }
                  >
                    <Area />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/area/:id"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"منطقه ها"}
                    header={
                      <HStack
                        w={"100%"}
                        justifyContent={"space-between"}
                      ></HStack>
                    }
                  >
                    <Details />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/cameras_details/:id"
              element={
                <ProtectedRoute>
                  <MainLayout
                    title={"جزئیات دوربین"}
                    header={
                      <HStack w={"100%"} justifyContent={"end"}>
                        <Button colorScheme="blue" onClick={onOpenEditCamera} _focus={{outline:'none'}}>
                          ادیت کردن دوربین
                        </Button>
                        <Button variant={"outline"} _focus={{outline:'none'}}>دوربین بی صدا</Button>
                      </HStack>
                    }
                    isOpenEditCamera={isOpenEditCamera}
                    onCloseEditCamera={onCloseEditCamera}
                  >
                    <CamerasDeatils />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/about"
              element={
                <ProtectedRoute>
                  <MainLayout>
                    <About />
                  </MainLayout>{" "}
                </ProtectedRoute>
              }
            />

            {/* Pages without sidebar */}
            <Route path="/login" element={<Login />} />
          </Routes>
        </QueryParamProvider>
      </Router>
    </SWRConfig>
  );
};

export default App;
