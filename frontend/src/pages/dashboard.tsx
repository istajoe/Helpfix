import React, { useEffect, useState } from "react";
import NavbarMember from "../components/navbarMember"; // make sure import is correct
import { authApi, UserData } from "../api";
import WelcomeBanner from "../components/welcomeBanner";
import StatsCard from "../components/statsCardBanner";
import JobsTable from "../components/jobsTable";
import Notifications from "../components/notification";
import BecomeVendor from "../components/becomeVendor";

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authApi.getProfile();
        setUser(data);
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!user) return <p>User not found or not logged in.</p>;

  return (
    <>
      <NavbarMember user={user} /> {/* ✅ pass the required prop */}
      <div className="dashboard-container">
        <WelcomeBanner firstname={user.firstname} />

        <div className="stats-cards">
          <StatsCard title="Jobs Completed" value={12} />
          <StatsCard title="Pending Jobs" value={3} />
          <StatsCard title="Earnings" value="$450" />
        </div>

        <JobsTable />

        <Notifications />

        {user.role !== "vendor" && <BecomeVendor userId={user.id} />}
      </div>
    </>
  );
};

export default Dashboard;
