import React from "react";

const LifeCycleMethods = () => {
  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-bold">
          WHAT ARE COMPONENT LIFE CYCLE METHODS IN REACT?
        </h1>
        <div>
          <h1 className="pt-4 text-xl font-bold">
            Components Life Cycle Phases:
          </h1>
          <p className="text-xl">
            <strong>1.Mounting Phase:</strong> This phase occurs when an
            instance of a component is being created and inserted into the DOM{" "}
            <strong> (Birth of the component)</strong>.
          </p>
          <p className="text-xl">
            <strong>2.Updating Phase:</strong> This phase occurs when a
            component is being re-rendered as a result of changes to either its
            props or state <strong>(Growth of the component)</strong>.
          </p>
          <p className="text-xl">
            <strong>2.UnMounting Phase:</strong> This phase occurs when a
            component is being removed from the DOM{" "}
            <strong>(Deadth of the component)</strong>.
          </p>
        </div>
        <div className="my-4 text-xl">
          <p className="text-xl text-blue-700 mt-2">
            Component lifecycle methods are special methods that get called at
            various stages of component's life.
          </p>

          <p>
            <strong>1.Constructor:</strong> Constructor is a special method that
            is used for initializing component's state or performing any setup
            that is needed before the component rendered.
          </p>
          <p>
            <strong>2.Super keyword:</strong> Super keyword is used in the
            constructor of a class component to call the constructor of a parent
            class.
          </p>
          <p>
            <strong>3.Render():</strong> The Render() method returns the React
            elements that will be rendered on the DOM.
          </p>
          <p>
            <strong>4.ComponentDidMount():</strong> ComponentDidMount()
            lifecycle method is a part of mountng phase and is called after a
            component has been rendered to the DOM .
          </p>
          <p className="px-4">
            Mostly Used for side effects. For Example: External data fetching .
          </p>
          <p>
            <strong>4.ComponentDidUpdate():</strong> ComponentDidUpdate()
            lifecycle method is a part of updating phase and is called after a
            component has been updated(props or state changes) .
          </p>
          <p className="px-4">
            For Example: After data is initially fetched by the
            ComponentDidMount() method, if the user changes some property in the
            component ,then ComponentDidUpdate() method can be used to re-fetch
            the data again .
          </p>
          <p>
            <strong>5.ComponentWillUnMount():</strong> ComponentWillUnMount()
            lifecycle method is a part of unmounting phase and is called just
            before a component is unmounted and removed from the DOM.
          </p>
          <p className="px-4">
            It is used for cleanup tasks ,freeing up resources or cancelling any
            ongoing processes For Ex:remove event listeners.
          </p>
        </div>
      </div>
    </>
  );
};

export default LifeCycleMethods;
