import {
  BsUpload,
  BsSliders,
} from "react-icons/bs";
import { RiFileZipFill } from "react-icons/ri";
import { RiFilePdfFill } from "react-icons/ri";
import { GoVideo } from "react-icons/go";
import { RiFileExcelFill } from "react-icons/ri";
import { FaRegFolder } from "react-icons/fa";
import { RiImage2Fill } from "react-icons/ri";
import { Link } from "react-router-dom";

const documents = [
  {
    icon: <RiFileZipFill />,
    iconClass: "zip",
    name: "Artboard-documents.zip",
    type: "Zip File",
    size: "4.57 MB",
    date: "12 Dec 2021",
  },
  {
    icon: <RiFilePdfFill />,
    iconClass: "pdf",
    name: "Bank Management System",
    type: "PDF File",
    size: "8.89 MB",
    date: "24 Nov 2021",
  },
  {
    icon: <GoVideo />,
    iconClass: "video",
    name: "Tour-video.mp4",
    type: "MP4 File",
    size: "14.62 MB",
    date: "19 Nov 2021",
  },
  {
    icon: <RiFileExcelFill />,
    iconClass: "excel",
    name: "Account-statement.xsl",
    type: "XSL File",
    size: "2.38 KB",
    date: "14 Nov 2021",
  },
  {
    icon: <FaRegFolder />,
    iconClass: "folder",
    name: "Project Screenshots Collection",
    type: "Folder File",
    size: "87.24 MB",
    date: "08 Nov 2021",
  },
  {
    icon: <RiImage2Fill />,
    iconClass: "image",
    name: "Velzon-logo.png",
    type: "PNG File",
    size: "879 KB",
    date: "02 Nov 2021",
  },
];

export default function DocumentsTable() {
  return (
    <div className="takreeban-bg p-3 rounded-1 border-0 shadow-sm">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h6 className="mb-0 home-sec-2-box-h5">Documents</h6>
        <input
          type="file"
          id="fileUpload"
          hidden
          onChange={(e) => (e.target.files[0])}
        />
        <label
          htmlFor="fileUpload"
          className="upload-btn border-0 rounded-1 px-3 py-2 text-white"
          style={{ cursor: "pointer" }}
        >
          <BsUpload className="me-2" />
          Upload File
        </label>
      </div>

      <div className="table-responsive">
        <table className=" align-middle document-table takreeban-bg w-100">
          <thead>
            <tr>
              <th>File Name</th>
              <th>Type</th>
              <th>Size</th>
              <th className="text-nowrap">Upload Date</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {documents.map((item, index) => (
              <tr key={index}>
                <td>
                  <div className="d-flex align-items-center">
                    <div
                      className={`file-icon ${
                        item.type === "Zip File"
                          ? "parogress"
                          : item.type === "MP4 File"
                          ? "newlead-status"
                          : item.type === "XSL File"
                          ? "dealwon-status"
                          : item.type === "Folder File"
                          ? "jagera"
                          : "oganga"
                      }`}
                    >
                      {item.icon}
                    </div>

                    <span className="ms-3 file-name text-nowrap">
                      {item.name}
                    </span>
                  </div>
                </td>

                <td className="text-nowrap" style={{ fontSize: "14px" }}>
                  {item.type}
                </td>
                <td className="text-nowrap" style={{ fontSize: "14px" }}>
                  {item.size}
                </td>
                <td style={{ fontSize: "14px" }}>{item.date}</td>

                <td className="text-center">
                  <button className="action-btn">
                    <BsSliders size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-center pt-4 load-more-text">Load More</p>
      </div>
    </div>
  );
}
