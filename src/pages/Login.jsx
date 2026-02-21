import MainLayout from "../layouts/MainLayout";

function Login() {

  return (

    <MainLayout>


      <div className="bg-white dark:bg-gray-900 p-10 rounded shadow w-full text-center">


        <h1 className="text-4xl mb-6 font-bold">

          Login

        </h1>


        <input

          placeholder="Email"

          className="block p-3 mb-3 w-full bg-gray-200 dark:bg-gray-800"

        />


        <input

          placeholder="Password"

          className="block p-3 mb-3 w-full bg-gray-200 dark:bg-gray-800"

        />


        <select

          className="block p-3 mb-3 w-full bg-gray-200 dark:bg-gray-800"

        >

          <option>Student</option>

          <option>Admin</option>

        </select>


        <button

          className="bg-blue-600 text-white px-6 py-3 text-lg"

        >

          Login

        </button>


      </div>


    </MainLayout>

  );

}

export default Login;