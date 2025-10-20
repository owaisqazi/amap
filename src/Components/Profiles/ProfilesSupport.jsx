/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
import ProfilesCard from "./ProfilesCard";

export default function ProfilesSupport({data}) { 
  return (
    <div className="support bg-white">
      <div className="container p-sm-0">
        <div className="row ">{data?.user&&<ProfilesCard userdata={data}/>}</div>
      </div>
    </div>
  );
}
