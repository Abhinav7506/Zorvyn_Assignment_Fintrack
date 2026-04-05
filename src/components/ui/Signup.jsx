
export default function Signup() {
  return (
    
    <div className="flex flex-col gap-4">
 
      <input placeholder="Name" className="border p-2 rounded" />
      <input placeholder="Email" className="border p-2 rounded" />
      <input placeholder="Password" type="password" className="border p-2 rounded" />

      <button className="bg-black text-white py-2 rounded">
        Create Account
      </button>
    </div>
    
   
  );
}