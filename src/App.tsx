import {
  createBrowserRouter,
  createRoutesFromElements,
  Navigate,
  Route,
  RouterProvider,
} from "react-router-dom"
// library
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
// layouts
import RootLayout from "./layouts/RootLayout"
// pages
import Home from "./pages/Home"
import Work, { archiveLoader } from "./pages/Work"
import CaseStudy from "./pages/CaseStudy"
import Contact, { contactAction } from "./pages/Contact"
import NotFound from "./pages/NotFound"
import ErrorPage from "./pages/ErrorPage"

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      {/* pathless route so loader errors render inside the header/footer layout */}
      <Route errorElement={<ErrorPage />}>
        <Route index element={<Home />} />
        <Route path="work" element={<Work />} loader={archiveLoader} />
        <Route path="work/:slug" element={<CaseStudy />} />
        {/* old site URLs */}
        <Route
          path="work/detail/:id"
          element={<Navigate to="/work" replace />}
        />
        <Route
          path="work/:category/:subcategory"
          element={<Navigate to="/work" replace />}
        />
        <Route path="contact" element={<Contact />} action={contactAction} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>,
  ),
)

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer autoClose={4000} position="bottom-right" />
    </>
  )
}

export default App
