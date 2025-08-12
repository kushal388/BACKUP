import { useState } from "react";
import "./App.css";
import StatelessComponenet from "./components/StatelessComponenet";
import Props from "./components/Props";
import IterationMap from "./components/IterationMap";
import React, { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UseReducerHook from "./components/UseReducerHook";
const PropParent = React.lazy(() => import("./components/PropParent"));
const Navigation = React.lazy(() => import("./components/Navigation"));
const Hooks = React.lazy(() => import("./components/Hooks"));
const UseStateHook = React.lazy(() => import("./components/UseStateHook"));
const UseRefHook = React.lazy(() => import("./components/UseRefHook"));
const UseEffectHook = React.lazy(() => import("./components/UseEffectHook"));
const UseCallBackHook = React.lazy(() => import("./components/UseCallBackHook"));
const UseContext = React.lazy(() => import("./components/UseContext"));
const UseLayoutEffectHook = React.lazy(() => import("./components/UseLayoutEffectHook"));
const CustomHook = React.lazy(() => import("./components/CustomHook"));
const Controlled = React.lazy(() => import("./components/Controlled"));
const UnControlled = React.lazy(() => import("./components/UnControlled"));
const HigherOrder = React.lazy(() => import("./components/HigherOrder"));
const Debouncing = React.lazy(() => import("./components/Debouncing"));
const FetchApi = React.lazy(() => import("./components/FetchApi"));
const AxiosApi = React.lazy(() => import("./components/AxiosApi"));
const LifeCycleMethods = React.lazy(() => import("./components/LifeCycleMethods"));
const UseMemoHook = React.lazy(() => import("./components/UseMemoHook"));
const ReactAndReactNative = React.lazy(() => import("./components/ReactAndReactNative"));
const DelayBtn=React.lazy(()=>import("./components/DelayBtn"))

function App() {
  const props = { city: "Bengaluru", state: "Karnataka" };
  return (
    <>
      <div>
        {/* <StatelessComponenet/>
       <Props name="sangamesh" age="24" {...props}/>
       <IterationMap/>
       <PropParent/> */}
      </div>

      <BrowserRouter>
        <Suspense fallback={<div>Please wait Loading</div>}>
          <Navigation />

          <Routes>
            <Route path="/propsdrilling" element={<PropParent />} />
            <Route path="/hooks" element={<Hooks />} />
            <Route path="/usestate" element={<UseStateHook />} />
            <Route path="/useeffect" element={<UseEffectHook />} />
            <Route path="/useref" element={<UseRefHook />} />
            <Route path="/usememo" element={<UseMemoHook />} />
            <Route path="/usecallback" element={<UseCallBackHook />} />
            <Route path="/usecontext" element={<UseContext />} />
            <Route path="/usereducer" element={<UseReducerHook />} />
            <Route path="/uselayout" element={<UseLayoutEffectHook />} />
            <Route path="/custom" element={<CustomHook />} />
            <Route path="/controlled" element={<Controlled />} />
            <Route path="/uncontrolled" element={<UnControlled />} />
            <Route path="/higherorder" element={<HigherOrder />} />
            <Route path="/debouncing" element={<Debouncing />} />
            <Route path="/fetchapi" element={<FetchApi />} />
            <Route path="/axiosapi" element={<AxiosApi />} />
            <Route path="/lifecycle" element={<LifeCycleMethods />} />
            <Route path="/native" element={<ReactAndReactNative />} />
            <Route path="/delay" element={<DelayBtn />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  );
}

export default App;
