import React, { ComponentProps } from "react";

// 1. Get ALL standard attributes for a native <main> element
/*
  This utility type fetches all valid props (like 'children', 'className', 'id', etc.) 
  that the native HTML <main> tag accepts.
*/
type MainElementProps = ComponentProps<"main">;

// 2. Define our MainProps interface, inheriting all native <main> props
// This is the best practice for building highly flexible and extensible wrapper components.
interface MainProps extends MainElementProps {
  // Add custom props here if needed, e.g.:
  // isFullWidth?: boolean;
}

// 3. Destructure and spread the rest of the props
/* { children, ...rest } means:
  1. JS Action (Runtime): Pull the 'children' property into a local VARIABLE named 'children'.
  2. JS Action (Runtime): Collect ALL OTHER properties from the incoming 'props' object 
     and store them in a new OBJECT named 'rest'.
     (NB: 'rest' is an object because the incoming 'props' argument is always an object.)
*/
/*
  : MainProps means:
  1. TS Label (Compile-time): The object being processed must conform to the MainProps interface.
  2. TS Rule (Structural Typing): The object must include AT LEAST all required properties 
     (no less), but it can include extra, non-standard properties (no error for more).
*/
export default function Main({ children, ...rest }: MainProps) {
  return (
    /*
      The Spread Operator (...) takes all key/value pairs from the 'rest' object 
      (e.g., className: 'p-4', id: 'main-content') and applies them as attributes 
      directly to the native <main> element.
    */
    <main {...rest}>{children}</main>
  );
}
