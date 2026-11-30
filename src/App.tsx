import { useEffect } from "react"
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom"
// helpers
import { getTypeMode, setLightMode } from "./helpers/Utils"
// library
import _ from "lodash"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
// layouts
import RootLayout from "./layouts/RootLayout"
import WorksLayout, { worksLoader } from "./layouts/WorksLayout"
// pages
import Home from "./pages/Home"
import WorksCategory from "./pages/WorksCategory"
import WorksAdvertCategory from "./pages/WorksAdvertCategory"
import WorksDetail from "./pages/WorksDetail"
import Contact, { contactAction, contactLoader } from "./pages/Contact"
import NotFound from "./pages/NotFound"
import ErrorPage from "./pages/ErrorPage"

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      {/* pathless route so loader errors render inside the header/footer layout */}
      <Route errorElement={<ErrorPage />}>
        <Route index element={<Home />} />
        <Route
          id="works"
          path="work"
          element={<WorksLayout />}
          loader={worksLoader}
        >
          {/* children read the parent's data with useRouteLoaderData("works") */}
          <Route path=":category" element={<WorksCategory />} />
          <Route
            path=":category/:subcategory"
            element={<WorksAdvertCategory />}
          />
        </Route>
        <Route path="work/detail/:id" element={<WorksDetail />} />
        <Route
          path="contact"
          element={<Contact />}
          loader={contactLoader}
          action={contactAction}
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>,
  ),
)

// pick the colour theme once per visit, so re-running the effect can't add a second one
const themeId = _.random(1, 3)

function App() {
  useEffect(() => {
    // localStorage
    if (getTypeMode()) {
      document.body.classList.add(`${getTypeMode()}-mode`)
    } else {
      setLightMode()
    }

    document.body.classList.add(`theme${themeId}`)
    const favicon = document.querySelector<HTMLLinkElement>(
      `[data-image="favicon"]`,
    )
    if (favicon) favicon.href = `/favicon${themeId}.png`
  }, [])

  return (
    <div className="App">
      <RouterProvider router={router} />
      <ToastContainer autoClose={3000} />
    </div>
  )
}

export default App
