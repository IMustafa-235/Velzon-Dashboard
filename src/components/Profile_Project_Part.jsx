import React from 'react'
import avatar1 from "./../assets/avatar-1.jpg"
import sfaf from "./../assets/sfaf.png"
import nm4 from "./../assets/n_m_4.png"
import disco from "./../assets/avatar-7.jpg"
import maggewali from "./../assets/n_m_3.png"
import boii from "./../assets/avatar-9.jpg"
import pingg from "./../assets/ping-imgg.jpg"
import chashmewali from "./../assets/chashme_wali_larki.jpg"
import headwali from "./../assets/n_m_2.png"

const Profile_Project_Part = () => {
    const profileData = [
        {
          id: 1,
          projectName: "Chat App Update",
          lastUpdate: "2 year Ago",
          status: "Inprogress",
          members: [avatar1, sfaf, nm4  ],
          border: "#f7b84b"
        },
        {
          id: 2,
          projectName: "ABC Project Customization",
          lastUpdate: "2 month Ago",
          status: "Progress",
          members: [nm4, disco, maggewali, boii],
          border: "#0ab39c"
        },
        {
          id: 3,
          projectName: "Client - Frank Hook",
          lastUpdate: "1 hr Ago",
          status: "New",
          members: [pingg, nm4, sfaf],
          border: "#299cdb"
        },
        {
          id: 4,
          projectName: "Velzon Project",
          lastUpdate: "11 hr Ago",
          status: "Completed",
          members: [disco, chashmewali],
          border: "#405189"
        },
        {
          id: 5,
          projectName: "Brand Logo Design",
          lastUpdate: "10 min Ago",
          status: "New",
          members: [disco, maggewali, nm4],
          border: "#f06548"
        },
        {
          id: 6,
          projectName: "Chat App",
          lastUpdate: "8 hr Ago",
          status: "Inporgress",
          members: [nm4, sfaf, pingg],
          border: "#405189"
        },
        {
          id: 7,
          projectName: "Project Update",
          lastUpdate: "48 min Ago",
          status: "Inporgress",
          members: [maggewali, chashmewali, pingg],
          border: "#f7b84b"
        },
        {
          id: 8,
          projectName: "Client - Jennifer",
          lastUpdate: "30 min Ago",
          status: "Progress",
          members: [avatar1],
          border: "#0ab39c"
        },
        {
          id: 9,
          projectName: "Business Template - UI/UX design",
          lastUpdate: "7 month Ago",
          status: "Completed",
          members: [headwali],
          border: "#299cdb"
        },
        {
          id: 10,
          projectName: "Update Project",
          lastUpdate: "1 month Ago",
          status: "New",
          members: [disco, nm4],
          border: "#0ab39c"
        },
        {
          id: 11,
          projectName: "Bank Management System",
          lastUpdate: "10 month Ago",
          status: "Completed",
          members: [disco,maggewali, chashmewali, boii],
          border: "#f06548"
        },
        {
          id: 12,
          projectName: "PSD to HTML convert",
          lastUpdate: "29 min Ago",
          status: "New",
          members: [disco,],
          border: "#405189"
        },
      ];
  return (
    <div className='d-flex flex-wrap gap-4'>
            {profileData.map((elemItem) => (
            <div key={elemItem.id}  className="liotega p-4 d-flex flex-column justify-content-center gap-4 rounded-1 location-heading-parent" style={{borderLeft: `3px solid ${elemItem.border}`}}>
              <div className="d-flex justify-content-between align-items-start">
                <div className="flex-grow-1 d-flex flex-column justify-content-center gap-2 ">
                  <p
                    className="mb-0 text-truncate a7taijg text-start"
                    style={{ fontSize: "13.5px", fontWeight: "401" }}
                  >
                    {elemItem.projectName}
                  </p>

                  <p
                    className="mb-0 text-truncate text-start"
                    style={{ fontSize: "13px" }}
                  >
                    <span style={{ color: "#878a99" }}>Last Update : </span>
                    <span style={{ fontWeight: "401" }}>
                      {elemItem.lastUpdate}
                    </span>
                  </p>
                </div>

                <div
                  className={`d-flex align-items-center justify-content-center px-2 rounded-1 fw-semibold ${elemItem.status === "Completed" ? "dealwon-status": elemItem.status === "Progress"? "parogress" : elemItem.status === "New"? "jagera" : "introcall-status"}`}
                  style={{ fontSize: "10px" }}
                >
                  {elemItem.status}
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <p
                  className="mb-0"
                  style={{
                    color: "#878a99",
                    fontWeight: "401",
                    fontSize: "12px",
                  }}
                >
                  Members :
                </p>

                <div className="d-flex">
                  {elemItem.members.map((user, index) => (
                    <img
                      key={index}
                      src={user}
                      className="rounded-circle"
                      style={{marginLeft:"-10px"}}
                      width={35}
                    />
                  ))}
                </div>
              </div>
            </div>
        ))}
    </div>
  )
}

export default Profile_Project_Part
