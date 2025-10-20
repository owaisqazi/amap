
import { useEffect } from "react";
import Layout from "../../Layout/Layout";
import Banner from "../../Components/Banner/Banner";
import Join from "../../Components/Join/Join";
import ProfilesSupport from "../../Components/Profiles/ProfilesSupport";
import { useAllProfiles } from "../../Services/Profile";

function Profile() {
  const {data} = useAllProfiles()
console.log(data,'data--->');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <Layout>
      <Banner name='Profile'/>
      <ProfilesSupport data={data}/>
      <Join/>
    </Layout>
  );
}

export default Profile;
