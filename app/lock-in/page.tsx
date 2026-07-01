import { Suspense } from "react";
import Cabin from "./Cabin";

// The focus space: a window seat for the duration of the flight. The cabin
// reads the route from the URL (?from=JFK&to=CDG), so it renders client-side
// inside a Suspense boundary.
export default function LockIn() {
  return (
    <Suspense fallback={null}>
      <Cabin />
    </Suspense>
  );
}
