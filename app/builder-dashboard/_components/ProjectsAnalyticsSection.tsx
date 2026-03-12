import RecentProjects from "./RecentProjects";
import AnalyticsOverview from "./AnalyticsOverview";

export default function ProjectsAnalyticsSection() {
    return (
        <div className="flex gap-2">

            <RecentProjects />

            <AnalyticsOverview />

        </div>
    );
}