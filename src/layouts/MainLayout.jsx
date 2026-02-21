import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {

  return (

    <div className="flex min-h-screen">


      {/* Sidebar */}

      <Sidebar />


      {/* Main Content */}

      <div

        className="flex-1 ml-64 flex justify-center items-center p-10"

      >

        <div className="w-full max-w-4xl">

          {children}

        </div>

      </div>


    </div>

  );

}

export default MainLayout;