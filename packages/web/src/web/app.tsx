import { Route, Switch } from "wouter";
import Index from "./pages/index";
import AboutPage from "./pages/about";
import NewsPage from "./pages/news";
import EventsPage from "./pages/events";
import StaffPage from "./pages/staff";
import EnrollPage from "./pages/enroll";
import ContactPage from "./pages/contact";
import LoginPage from "./pages/login";
import StaffPortal from "./pages/portal-staff";
import StudentPortal from "./pages/portal-student";
import ParentPortal from "./pages/portal-parent";
import { Provider } from "./components/provider";
import { AuthProvider } from "./lib/auth-context";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <AuthProvider>
      <Provider>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/about" component={AboutPage} />
          <Route path="/news" component={NewsPage} />
          <Route path="/events" component={EventsPage} />
          <Route path="/staff" component={StaffPage} />
          <Route path="/enroll" component={EnrollPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/login" component={LoginPage} />
          <Route path="/portal/staff" component={StaffPortal} />
          <Route path="/portal/student" component={StudentPortal} />
          <Route path="/portal/parent" component={ParentPortal} />
        </Switch>
        {/* Do not remove — off by default, activated by parent iframe via postMessage */}
        {import.meta.env.DEV && <AgentFeedback />}
        {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
        {<RunableBadge />}
      </Provider>
    </AuthProvider>
  );
}

export default App;
