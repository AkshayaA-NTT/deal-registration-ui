import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { dealFormSchema } from "../validation/dealFormSchema";
import Navbar from "../components/Navbar";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function DealFormPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(dealFormSchema),
  });

  async function onSubmit(values) {
    const res = await API.post("/clients", values);
    navigate(`/spocs?client_id=${res.data.client_id}`);
  }

  return (
    <>
      <Navbar />

      <div className="pt-28 flex justify-center px-6">
        <div className="card w-full max-w-4xl">
          <h2 className="section-title">Create New Deal</h2>

          <form
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Loop through fields */}
            {Object.entries(dealFormSchema.shape).map(([field]) => (
              <div key={field}>
                <label className="text-sm font-medium text-gray-700 capitalize">
                  {field.replace(/_/g, " ")}
                </label>

                <input
                  {...register(field)}
                  className="input mt-1"
                />

                {/* Error message */}
                {errors[field] && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors[field].message}
                  </p>
                )}
              </div>
            ))}

            <button className="btn btn-primary col-span-full text-lg mt-4">
              Continue → Select SPOC
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
