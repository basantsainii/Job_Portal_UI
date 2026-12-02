import React, { useContext, useEffect, useState } from "react";
import LoginSignUpHeader from "./LoginSignUpHeader";
import { Outlet } from "react-router-dom";
import GenHomeRoot from "./GenHomeRoot.jsx";
import Footer from "../Footer.jsx";
import axios from "axios";
import { JobContext } from "../../Components/ForEmployee/JobContext.jsx";
import { BackendContext } from "../../Components/BackendDomainContext.jsx";

function GeneralDashBoard() {
  const { fetchJobs, setJobs } = useContext(JobContext);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const { BackEndDomain } = useContext(BackendContext);

  useEffect(() => {
    const controller = new AbortController();
    const getJobs = async () => {
      setStatus("loading");
      const date = Date.now();
      try {
        const res = await axios.get(`${BackEndDomain}/api/jobs-get`, {
          signal: controller.signal,
          timeout: 30000,
        });
        const foundedJobs = res.data.foundJobs.map((job) => {
          const currentDate = new Date(job?.createdAt);
          let updated = Math.floor(
            (date - currentDate) / (1000 * 60 * 60 * 24),
          );
          if (updated < 1) {
            updated = Math.floor((date - currentDate) / (1000 * 60 * 60));
            if (updated < 1) {
              updated = Math.floor((date - currentDate) / (1000 * 60));
              return { ...job, updatedAt: `${updated} min` };
            }
            return { ...job, updatedAt: `${updated} hr` };
          } else if (updated == 1) {
            return { ...job, updatedAt: `${updated} day` };
          } else {
            return { ...job, updatedAt: `${updated} days` };
          }
        });
        if (controller.signal.aborted) return;
        setJobs(foundedJobs);
        setStatus("ready");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    };

    getJobs();
    return () => controller.abort();
  }, [fetchJobs, BackEndDomain, setJobs, attempt]);

  return (
    <>
      <LoginSignUpHeader></LoginSignUpHeader>
      <div className="bg-[#F7F7FF]">
        <GenHomeRoot>
          <Outlet
            context={{ status, retry: () => setAttempt((value) => value + 1) }}
          />
        </GenHomeRoot>
      </div>
      <Footer></Footer>
    </>
  );
}

export default GeneralDashBoard;
