/*
Like OMCCDV's systemlink, you can view the values of nearly everything here.
However, since displaying everything at once causes a cyclic object error, we
will use foldables and only calculate what the user actually opens.
*/
"use strict";
const systemlinkModel = {} // Maps each systemlink entry to its contents
// Objects expand into further foldables, non-objects just directly list their contents.
/**
 * Generates the contents of an entry of Systemlink.
 * @param {string} name The full name path of this entry.
 * @param {*} contents The data to be represented by this entry.
 * @returns {HTMLElement}
 */
function createSystemlink(name, contents) {
    systemlinkModel[name] = contents;
    if (typeof contents === "object" && contents !== null) {
        let link = document.createElement("div");
        link.id = "systemlinkEntry_" + name;
        link.dataset.open = false;
        let linkHeader = document.createElement("div");
        linkHeader.style["font-weight"] = 700;
        linkHeader.innerText = "► " + name.split(".").reverse()[0]; // ► for closed, ▼ for open
        linkHeader.addEventListener("click", () => expandSystemlink(name));
        link.appendChild(linkHeader);
        let linkContents = document.createElement("div");
        linkContents.style["border-style"] = "solid";
        linkContents.style["border-radius"] = "1px";
        linkContents.style["border-color"] = "#000000";
        linkContents.style["padding-left"] = "12px";
        linkContents.style["padding-right"] = "12px";
        linkContents.style["display"] = "none";
        link.appendChild(linkContents);
        return link;
    } else {
        let link = document.createElement("div");
        link.innerHTML = "<b>" + name.split(".").reverse()[0] + "</b>: " + String(contents);
        return link;
    }
}
/**
 * Expands or contracts an entry of Systemlink.
 * @param {string} name The full name path of this entry.
 */
function expandSystemlink(name) {
    if (document.getElementById("systemlinkEntry_" + name).dataset.open === "true") {
        document.getElementById("systemlinkEntry_" + name).children[0].innerText = "► " + name.split(".").reverse()[0];
        document.getElementById("systemlinkEntry_" + name).children[1].style.display = "none";
        document.getElementById("systemlinkEntry_" + name).children[1].innerText = "";
        document.getElementById("systemlinkEntry_" + name).dataset.open = "false";
    } else {
        document.getElementById("systemlinkEntry_" + name).children[0].innerText = "▼ " + name.split(".").reverse()[0];
        document.getElementById("systemlinkEntry_" + name).children[1].style.display = "inline-block";
        for (let entry of Object.keys(systemlinkModel[name])) {
            document.getElementById("systemlinkEntry_" + name).children[1].appendChild(createSystemlink(name + "." + entry, systemlinkModel[name][entry]));
        }
        document.getElementById("systemlinkEntry_" + name).dataset.open = "true";
    }
}
document.getElementById("systemlinkContainer").appendChild(createSystemlink("window", window));