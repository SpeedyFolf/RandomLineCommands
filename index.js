/* Modules */
require('dotenv').config(); // Load environment variables safely
var fs = require("fs");
var _ = require("lodash");
var irc = require("tmi.js");

/* --- GLOBAL ERROR CATCHING WITH A 1GB SAFETY BRAKE --- */
// This stops Node from dying and closing your terminal tab!
function safeAppendLog(filename, message) {
	const ONE_GB = 1024 * 1024 * 1024; // 1,073,741,824 bytes

	try {
		// Check if the file exists and get its size
		if (fs.existsSync(filename)) {
			const stats = fs.statSync(filename);
			if (stats.size >= ONE_GB) {
				// If it's already full, stop appending completely so your drive doesn't fill up
				console.error(`WARN: Log file ${filename} has reached the 1GB limit. Logging suspended.`);
				return;
			}
		}

		// If it's safe and under 1GB, write to it
		fs.appendFileSync(filename, message);
	} catch (e) {
		console.error("Failed to write to log file:", e);
	}
}

process.on('uncaughtException', (err) => {
	const msg = `[${new Date().toLocaleString()}] CRASH PREVENTED (Uncaught Exception): ${err.stack || err}\n`;
	console.error(msg);
	safeAppendLog('crash.log', msg);
});

process.on('unhandledRejection', (reason, promise) => {
	const msg = `[${new Date().toLocaleString()}] CRASH PREVENTED (Unhandled Promise): ${reason}\n`;
	console.error(msg);
	safeAppendLog('crash.log', msg);
});

/* Single line commands */
var commandscommandfile = "./lines/Singles/Commands.txt";
var emojicategoriesfile = "./lines/Singles/EmojiCategories.txt";
var zerowidthjoinerfile = "./lines/Singles/ZeroWidthJoiner.txt";
/* Animal Facts lines */
var bearfactfile = "./lines/Animal Facts/Bear.txt";
var catfactfile = "./lines/Animal Facts/Cat.txt";
var elephantfactfile = "./lines/Animal Facts/Elephant.txt";
var foxfactfile = "./lines/Animal Facts/Fox.txt";
var goatfactfile = "./lines/Animal Facts/Goat.txt";
var horsefactfile = "./lines/Animal Facts/Horse.txt";
var penguinfactfile = "./lines/Animal Facts/Penguin.txt";
var realgoatfactfile = "./lines/Animal Facts/Real Goat.txt";
var turtlefactfile = "./lines/Animal Facts/Turtle.txt";
var wolffactfile = "./lines/Animal Facts/Wolf.txt";
/* Discord lines */
var discordjoinfile = "./lines/Discord/Join Messages.txt";
var discordloadfile = "./lines/Discord/Loading Messages.txt";
/* Emoji lines */
var activityemojifile = "./lines/Emoji/Activity.txt";
var animalsnatureemojifile = "./lines/Emoji/Animals & Nature.txt";
var flagsemojifile = "./lines/Emoji/Flags.txt";
var fooddrinkemojifile = "./lines/Emoji/Food & Drink.txt";
var objectsemojifile = "./lines/Emoji/Objects.txt";
var smileysemojifile = "./lines/Emoji/Smileys.txt";
var peopleemojifile = "./lines/Emoji/People.txt";
var symbolsemojifile = "./lines/Emoji/Symbols.txt";
var travelplacesemojifile = "./lines/Emoji/Travel & Places.txt";
/* General Facts lines */
var generalfactfile = "./lines/General Facts/Fact.txt";
var flagfactfile = "./lines/General Facts/Flag Fact.txt";
var pizzafactfile = "./lines/General Facts/Pizza Fact.txt";
var truckingfactfile = "./lines/General Facts/Trucking Fact.txt";
var yoshifactfile = "./lines/General Facts/Yoshi Fact.txt";
/* GTASA People lines */
var nativeamericanalienfile = "./lines/GTASA People/NativeAmericanAlien.txt";
var twelevefile = "./lines/GTASA People/Tweleve.txt";
/* GTASA Places lines */
var ammunationfile = "./lines/GTASA Places/AmmuNation.txt";
var bincofile = "./lines/GTASA Places/Binco.txt";
var burgershotfile = "./lines/GTASA Places/BurgerShot.txt";
var cluckinbellfile = "./lines/GTASA Places/CluckinBell.txt";
var wellstackedfile = "./lines/GTASA Places/WellStacked.txt";
/* GTASA Vehicle Colors lines */
var cropdusterfile = "./lines/GTASA Vehicle Colors/Cropduster.txt";
var nrgfivezerozerofile = "./lines/GTASA Vehicle Colors/NRG-500.txt";
var squalofile = "./lines/GTASA Vehicle Colors/Squalo.txt";
/* Minigames lines */
var eightballfile = "./lines/Minigames/8Ball.txt";
/* Misc lines */
var afkfile = "./lines/Misc/AFK.txt";
var farcrytwofile = "./lines/Misc/FarCry2.txt";
var grimfandangoremasteredfile = "./lines/Misc/GrimFandangoRemastered.txt";
var minecraftsplashfile = "./lines/Misc/MinecraftSplash.txt";
var portaltwofile = "./lines/Misc/Portal2.txt";
var swatfouredtipfile = "./lines/Misc/SWAT4EdTip.txt";
var terrariatitlebarfile = "./lines/Misc/TerrariaTitlebar.txt";
var twitchemotefile = "./lines/Misc/TwitchEmote.txt";
/* Quotes lines */
var onetwothreerobotfile = "./lines/Quotes/123robot.txt";
var akumatiefile = "./lines/Quotes/Akumatie.txt";
var blueyfile = "./lines/Quotes/Bluey.txt";
var pizzafourlifefile = "./lines/Quotes/PizzaFourLife.txt";
var speedyfolffile = "./lines/Quotes/SpeedyFolf.txt";
var speedyfuskyfile = "./lines/Quotes/SpeedyFusky.txt";
var wolfbloxerzerosixfile = "./lines/Quotes/wolfbloxer06.txt";
/* Rockstar lines */
/* Bully lines */
var bullyfile = "./lines/Rockstar/BULLY.txt";
/* GTA lines */
var fakeMainOutputFile = "./lines/Rockstar/fakeMainOutputFile.txt";
var gtaonefile = "./lines/Rockstar/GTA1.txt";
var gtaonealtfile = "./lines/Rockstar/GTA1ALT.txt";
var gtatwofile = "./lines/Rockstar/GTA2.txt";
var gtathreefile = "./lines/Rockstar/GTA3.txt";
var gtathreedefile = "./lines/Rockstar/GTA3DE.txt";
var gtaadvancefile = "./lines/Rockstar/GTAADVANCE.txt";
var gtaadvancealtfile = "./lines/Rockstar/GTAADVANCEALT.txt";
var gtactwfile = "./lines/Rockstar/GTACTW.txt";
var gtactwaltfile = "./lines/Rockstar/GTACTWALT.txt";
var gtaivfile = "./lines/Rockstar/GTAIV.txt";
var gtalcsfile = "./lines/Rockstar/GTALCS.txt";
var gtasafile = "./lines/Rockstar/GTASA.txt";
var gtasadefile = "./lines/Rockstar/GTASADE.txt";
var gtatbogtfile = "./lines/Rockstar/GTATBOGT.txt";
var gtatladfile = "./lines/Rockstar/GTATLAD.txt";
var gtavfile = "./lines/Rockstar/GTAV.txt";
var gtavifile = "./lines/Rockstar/GTAVI.txt";
var gtavcfile = "./lines/Rockstar/GTAVC.txt";
var gtavcdefile = "./lines/Rockstar/GTAVCDE.txt";
var gtavcsfile = "./lines/Rockstar/GTAVCS.txt";
/* LA Noire lines */
var lanoirefile = "./lines/Rockstar/LANOIRE.txt";
/* Mafia lines */
var mafiafile = "./lines/Rockstar/MAFIA.txt";
var mafiatwofile = "./lines/Rockstar/MAFIA2.txt";
var mafiathreefile = "./lines/Rockstar/MAFIA3.txt";
var mafiadefile = "./lines/Rockstar/MAFIADE.txt";
/* Manhunt lines */
var manhuntfile = "./lines/Rockstar/MANHUNT.txt";
var manhunttwofile = "./lines/Rockstar/MANHUNT2.txt";
/* Max Payne lines */
var maxpaynethreefile = "./lines/Rockstar/MAXPAYNE3.txt";
var maxpaynethreealtfile = "./lines/Rockstar/MAXPAYNE3ALT.txt";
/* MC lines */
var mclafile = "./lines/Rockstar/MCLA.txt";
/* RDR lines */
var rdrfile = "./lines/Rockstar/RDR.txt";
var rdrtwofile = "./lines/Rockstar/RDR2.txt";
/* Sopranos lines */
var sopranosfile = "./lines/Rockstar/SOPRANOS.txt";
/* The Warriors lines */
var thewarriorsfile = "./lines/Rockstar/THEWARRIORS.txt";
/* Split text */
var splittext = "";

const OPTIONS = {
	options: {
		debug: true,
	},
	connection: {
		/* server: "irc.swiftirc.net", */
		/* port: 6667, */
		random: "chat",
		reconnect: true,
	},
	identity: {
		username: process.env.TWITCH_USER,
		/* Get an IRC token: https://twitchtokengenerator.com (chat:read + chat:edit) */
		password: process.env.TWITCH_OAUTH,
	},
	channels: [
		"#123robot", "#akumatie", "#aminecrafter101", "#carelessgrin", "#droosy",
		"#formidiblethunder", "#iamsimondiamond", "#joshimuznonstop", "#lotsofs",
		"#lucianisacat", "#marshalltherealcarry1", "#misterfolg", "#pizzafourlife",
		"#pizzaivbot", "#pizzaivlife", "#speedyfolf", "#speedyfusky", "#wolfbloxer06",
		"#wuzicz", "#zazzah_"
	],
};

var client = new irc.client(OPTIONS);
client.connect();

client.on("chat", function (channel, user, message, self) {
	readMessages(channel, user, message, self);
});

function readMessages(channel, user, message, self) {
	/* Splits message into a string array, every item seperated by a space */
	splittext = [];
	splittext = message.split(" ");
	/* Checks the first word */
	switch (splittext[0].toLowerCase()) {
		/* case "!commands": */
		case "!cmds":
		case "!pizzacmds":
		case "!pizzacommands":
			readTheFile(channel, commandscommandfile);
			break;
		case "!emojicmds":
		case "!emojicommands":
		case "!emojicategories":
			readTheFile(channel, emojicategoriesfile);
			break;
		case "!zwj":
		case "!zerowidthjoiner":
			readTheFile(channel, zerowidthjoinerfile);
			break;
		case "!bearfact":
		case "!bearfacts":
			readTheFile(channel, bearfactfile);
			break;
		case "!catfact":
		case "!catfacts":
			readTheFile(channel, catfactfile);
			break;
		case "!elephantfact":
		case "!elephantfacts":
			readTheFile(channel, elephantfactfile);
			break;
		case "!foxfact":
		case "!foxfacts":
			readTheFile(channel, foxfactfile);
			break;
		case "!goatfact":
		case "!goatfacts":
			readTheFile(channel, goatfactfile);
			break;
		case "!horsefact":
		case "!horsefacts":
		case "!ponyfact":
		case "!ponyfacts":
			readTheFile(channel, horsefactfile);
			break;
		case "!penguinfact":
		case "!penguinfacts":
			readTheFile(channel, penguinfactfile);
			break;
		case "!realgoatfact":
		case "!realgoatfacts":
			readTheFile(channel, realgoatfactfile);
			break;
		case "!turtlefact":
		case "!turtlefacts":
			readTheFile(channel, turtlefactfile);
			break;
		case "!wolffact":
		case "!wolffacts":
			readTheFile(channel, wolffactfile);
			break;
		case "!discordjoin":
		case "!discordjoinmessage":
		case "!discordjoinmessages":
			readTheFile(channel, discordjoinfile);
			break;
		case "!discordload":
		case "!discordloading":
		case "!discordloadmessage":
		case "!discordloadmessages":
		case "!discordloadingmessage":
		case "!discordloadingmessages":
			readTheFile(channel, discordloadfile);
			break;
		case "!activity":
		case "!activities":
		case "!activityemoji":
		case "!activitiesemoji":
			readTheFile(channel, activityemojifile);
			break;
		case "!animalsnature":
		case "!animalsnatureemoji":
			readTheFile(channel, animalsnatureemojifile);
			break;
		case "!flags":
		case "!flag":
		case "!flagsemoji":
		case "!flagemoji":
			readTheFile(channel, flagsemojifile);
			break;
		case "!fooddrink":
		case "!fooddrinkemoji":
			readTheFile(channel, fooddrinkemojifile);
			break;
		case "!objects":
		case "!object":
		case "!objectsemoji":
		case "!objectemoji":
			readTheFile(channel, objectsemojifile);
			break;
		case "!smileys":
		case "!smileysemoji":
			readTheFile(channel, smileysemojifile);
			break;
		case "!people":
		case "!peopleemoji":
			readTheFile(channel, peopleemojifile);
			break;
		case "!symbols":
		case "!symbol":
		case "!symbolsemoji":
		case "!symbolemoji":
			readTheFile(channel, symbolsemojifile);
			break;
		case "!travelplaces":
		case "!travelplacesemoji":
			readTheFile(channel, travelplacesemojifile);
			break;
		case "!fact":
		case "!facts":
			readTheFile(channel, generalfactfile);
			break;
		case "!flagfact":
		case "!flagfacts":
			readTheFile(channel, flagfactfile);
			break;
		case "!pizzafact":
		case "!pizzafacts":
			readTheFile(channel, pizzafactfile);
			break;
		case "!truckingfact":
		case "!truckingfacts":
			readTheFile(channel, truckingfactfile);
			break;
		case "!yoshifact":
		case "!yoshifacts":
			readTheFile(channel, yoshifactfile);
			break;
		case "!nativeamericanalien":
			readTheFile(channel, nativeamericanalienfile);
			break;
		case "!tweleve":
		case "!twelve":
		case "!orange12":
			readTheFile(channel, twelevefile);
			break;
		case "!ammunation":
			readTheFile(channel, ammunationfile);
			break;
		case "!binco":
			readTheFile(channel, bincofile);
			break;
		case "!burgershot":
			readTheFile(channel, burgershotfile);
			break;
		case "!cluckinbell":
			readTheFile(channel, cluckinbellfile);
			break;
		case "!wellstacked":
			readTheFile(channel, wellstackedfile);
			break;
		case "!cropdustercolors":
		case "!cropdustercolours":
		case "!guesscropdustercolors":
		case "!guesscropdustercolours":
			readTheFile(channel, cropdusterfile);
			break;
		case "!nrg-500colors":
		case "!nrg-500colours":
		case "!nrg500colors":
		case "!nrg500colours":
		case "!guessnrg-500colors":
		case "!guessnrg-500colours":
		case "!guessnrg500colors":
		case "!guessnrg500colours":
		case "!guessnrgcolors":
		case "!guessnrgcolours":
		case "!nrgcolors":
		case "!nrgcolours":
			readTheFile(channel, nrgfivezerozerofile);
			break;
		case "!squalocolors":
		case "!squalocolours":
		case "!guesssqualocolors":
		case "!guesssqualocolours":
			readTheFile(channel, squalofile);
			break;
		case "!8ball":
		case "!8-ball":
		case "!eightball":
		case "!eight-ball":
			readTheFile(channel, eightballfile);
			break;
		case "!whyreset":
			readTheFile(channel, afkfile);
			break;
		case "!fc2":
		case "!farcry2":
		case "!farcrytwo":
			readTheFile(channel, farcrytwofile);
			break;
		case "!gfr":
		case "!grimfandangoremastered":
			readTheFile(channel, grimfandangoremasteredfile);
			break;
		case "!mc":
		case "!minecraft":
		case "!minecraftsplash":
			readTheFile(channel, minecraftsplashfile);
			break;
		case "!portal2":
		case "!portaltwo":
			readTheFile(channel, portaltwofile);
			break;
		case "!swat4edtip":
		case "!swat4edtips":
		case "!swat4editortip":
		case "!swat4editortips":
			readTheFile(channel, swatfouredtipfile);
			break;
		case "!terraria":
		case "!terrariatitle":
		case "!terrariatitlebar":
			readTheFile(channel, terrariatitlebarfile);
			break;
		case "!twitchemote":
		case "!ttvemote":
			readTheFile(channel, twitchemotefile);
			break;
		case "!123robot":
		case "!123robotquote":
			readTheFile(channel, onetwothreerobotfile);
			break;
		case "!akumatie":
		case "!akumatiequote":
			readTheFile(channel, akumatiefile);
			break;
		case "!bluey":
			readTheFile(channel, blueyfile);
			break;
		case "!pizzaquote":
		case "!pizzafourlife":
		case "!pizzafourlifequote":
			readTheFile(channel, pizzafourlifefile);
			break;
		case "!folfquote":
		case "!speedyquote":
		case "!speedyfolf":
		case "!speedyfolfquote":
			readTheFile(channel, speedyfolffile);
			break;
		case "!fuskyquote":
		case "!speedyfusky":
		case "!speedyfuskyquote":
			readTheFile(channel, speedyfuskyfile);
			break;
		case "!wolfbloxer06":
		case "!wolfbloxer":
		case "!wolfbloxer06quote":
		case "!wolfbloxerquote":
		case "!wolfquote":
			readTheFile(channel, wolfbloxerzerosixfile);
			break;
		case "!bully":
			readTheFile(channel, bullyfile);
			break;
		case "!gtasascript":
			readTheFile(channel, fakeMainOutputFile);
			break;
		case "!gta1":
		case "!gta":
		case "!gtaone":
			readTheFile(channel, gtaonefile);
			break;
		case "!gta1alt":
		case "!gtaalt":
		case "!gtaonealt":
			readTheFile(channel, gtaonealtfile);
			break;
		case "!gta2":
		case "!gtatwo":
			readTheFile(channel, gtatwofile);
			break;
		case "!gtaadvance":
		case "!gtaadvanced":
		case "!gtaadv":
		case "!gtaa":
			readTheFile(channel, gtaadvancefile);
			break;
		case "!gtaadvancealt":
		case "!gtaadvancedalt":
		case "!gtaadvalt":
		case "!gtaaalt":
			readTheFile(channel, gtaadvancealtfile);
			break;
		case "!gtactw":
		case "!gtacw":
		case "!gtachinatownwars":
		case "!chinatownwars":
			readTheFile(channel, gtactwfile);
			break;
		case "!gtactwalt":
		case "!gtacwalt":
		case "!gtachinatownwarsalt":
		case "!chinatownwarsalt":
			readTheFile(channel, gtactwaltfile);
			break;
		case "!gtaiii":
		case "!gta3":
		case "!gtathree":
			readTheFile(channel, gtathreefile);
			break;
		case "!gtaiiide":
		case "!gta3de":
		case "!gtathreede":
		case "!gtaiiidefedition":
		case "!gta3defedition":
		case "!gtathreedefedition":
			readTheFile(channel, gtathreedefile);
			break;
		case "!gtaiv":
		case "!gta4":
		case "!gtafour":
			readTheFile(channel, gtaivfile);
			break;
		case "!gtalcs":
		case "!gtalibertycitystories":
		case "!libertycitystories":
			readTheFile(channel, gtalcsfile);
			break;
		case "!gtasa":
		case "!gtasanandreas":
		case "!sanandreas":
			readTheFile(channel, gtasafile);
			break;
		case "!gtasade":
		case "!gtasanandreasde":
		case "!sanandreasde":
		case "!gtasadefedition":
		case "!sanandreasdefedition":
		case "!gtasanandreasdefedition":
			readTheFile(channel, gtasadefile);
			break;
		case "!gtatbogt":
		case "!tbogt":
			readTheFile(channel, gtatbogtfile);
			break;
		case "!gtatlad":
		case "!tlad":
			readTheFile(channel, gtatladfile);
			break;
		case "!gtav":
		case "!gta5":
		case "!gtafive":
			readTheFile(channel, gtavfile);
			break;
		case "!gtavi":
		case "!gta6":
		case "!gtasix":
			readTheFile(channel, gtavifile);
			break;
		case "!gtavc":
		case "!gtavicecity":
		case "!vicecity":
			readTheFile(channel, gtavcfile);
			break;
		case "!gtavcde":
		case "!gtavicecityde":
		case "!vicecityde":
		case "!gtavcdefedition":
		case "!vicecitydefedition":
		case "!gtavicecitydefedition":
			readTheFile(channel, gtavcdefile);
			break;
		case "!gtavcs":
		case "!gtavicecitystories":
		case "!vicecitystories":
			readTheFile(channel, gtavcsfile);
			break;
		case "!lanoire":
			readTheFile(channel, lanoirefile);
			break;
		case "!mafia":
		case "!mafia1":
		case "!mafiaone":
			readTheFile(channel, mafiafile);
			break;
		case "!mafia2":
		case "!mafiatwo":
			readTheFile(channel, mafiatwofile);
			break;
		case "!mafia3":
		case "!mafiathree":
			readTheFile(channel, mafiathreefile);
			break;
		case "!mafiade":
		case "!mafiadefedition":
			readTheFile(channel, mafiadefile);
			break;
		case "!manhunt":
		case "!manhunt1":
		case "!manhuntone":
			readTheFile(channel, manhuntfile);
			break;
		case "!manhunt2":
		case "!manhunttwo":
			readTheFile(channel, manhunttwofile);
			break;
		case "!maxpayne3":
		case "!maxpaynethree":
			readTheFile(channel, maxpaynethreefile);
			break;
		case "!maxpayne3alt":
		case "!maxpaynethreealt":
			readTheFile(channel, maxpaynethreealtfile);
			break;
		case "!mcla":
		case "!midnightclubla":
		case "!mclosangeles":
		case "!midnightclublosangeles":
			readTheFile(channel, mclafile);
			break;
		case "!rdr":
		case "!rdr1":
		case "!rdrone":
			readTheFile(channel, rdrfile);
			break;
		case "!rdr2":
		case "!rdrtwo":
			readTheFile(channel, rdrtwofile);
			break;
		case "!sopranos":
			readTheFile(channel, sopranosfile);
			break;
		case "!thewarriors":
		case "!warriors":
			readTheFile(channel, thewarriorsfile);
			break;
	}
}

function readTheFile(channel, fileToRead) {
	fs.readFile(fileToRead, function (err, data) {
		if (err) {
			console.error(`Error reading file ${fileToRead}:`, err);
			client.say(channel, "⚠️ Technical error reading the quote file.");
			return; // Safely exit the function instead of crashing the app
		}

		var lines = data.toString().split("\n");

		/* Search feature */
		if (splittext[1]) {
			var textToSearch = splittext.toSpliced(0,1).join(' ');
			lines = lines.filter((str) => {
				return (str.toLowerCase().indexOf(textToSearch.toLowerCase()) >= 0);
			});
		}

		if (lines[0]) {
			client.say(
				channel,
				lines[Math.floor(Math.random() * (lines.length - 1))]
			);
		} else {
			client.say(
				channel,
				"⚠️ No quote with " +
					splittext.toSpliced(0,1).join(' ') +
					" could be found. Try something else."
			);
		}
	});
}
