import { useParams } from "react-router-dom";
import Site from "../../models/SiteModel";

const SiteForm = () => {
    const { userId } = useParams();
    return <Site.Form baseSaveData={{ AssociatedUserId: userId }}/>
}

export default SiteForm;