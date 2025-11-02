import { Metadata } from "next";
import ProfileRedirect from "./_components/ProfileRedirect";

export const metadata: Metadata = {
  title: "Profile | MedigenceAI",
  description: "Manage your MedigenceAI profile settings",
};

export default function ProfilePage() {
  return (
    // <div className="container max-w-5xl py-8">
    //   <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
    <ProfileRedirect redirectTo="/dashboard" closeOnSave />
    // </div>
  );
}