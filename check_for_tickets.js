// The page is written as if tickets are on sale, so the buttons still work if tickets.txt can't be
// read. When tickets.txt says anything other than YES, they are hidden.
function handleTicketsFile(ticketsFileContents) {
    if (!ticketsFileContents) return;
    let lines = ticketsFileContents.split("\n");

    let ticketsAvailable = false;
    let ticketLink = "";
    
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i].trim();
        if (line.toUpperCase().startsWith("TICKETS AVAILABLE")) {
            ticketsAvailable = line.toUpperCase().endsWith("YES");
        } else if (line.toUpperCase().startsWith("TICKET LINK")) {
            ticketLink = line.substring(line.indexOf(":") + 1).trim();
        }
    }

    if (ticketsAvailable) {
        let ticketSalesContainer = document.getElementById("ticket_sales_container");
        if (ticketSalesContainer) {
            ticketSalesContainer.style.display = "flex";
        }
        let buttonLink = document.querySelector("#ticket_sales_container a");
        if (buttonLink) {
            buttonLink.href = ticketLink;
        }
        [].slice.call(
            document.querySelectorAll(".remove_when_tickets_available")
        ).forEach(i => {
            i.parentElement.removeChild(i)
        });
        // Renovated pages: reveal the hidden "Buy tickets" actions and point them at the ticket link.
        [].slice.call(
            document.querySelectorAll(".show_when_tickets_available")
        ).forEach(i => {
            i.hidden = false;
            if (i.tagName == "A" && ticketLink) i.href = ticketLink;
        });
    } else {
        document.querySelectorAll(".show_when_tickets_available").forEach(i => { i.hidden = true; });
        document.querySelectorAll(".remove_when_tickets_available").forEach(i => { i.hidden = false; });
    }
}

async function fetchTicketsFile() {
    let url = "/tickets.txt";

    let response = await fetch(url);
    if (!response.ok) return;

    return await response.text();
}

async function checkForTickets() {
    let ticketsFileContents = await fetchTicketsFile();
    handleTicketsFile(ticketsFileContents);
}

checkForTickets();