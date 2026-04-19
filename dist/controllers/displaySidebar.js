import { roleCheck } from "../actions/sidebartagsDisplayAction.js";
//function to display sidebar tags
export function displayBar(current) {
    //select the container for sidebar links
    const bardiv = document.getElementById("bartags");
    //call the role check function to populate the sidebar based on user type
    roleCheck(current, bardiv);
}
//# sourceMappingURL=displaySidebar.js.map