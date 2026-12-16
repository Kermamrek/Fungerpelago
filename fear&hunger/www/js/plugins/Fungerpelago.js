// TODO: Update these to funger values
const URLVarID = 408; //archipelago URL variable ID
const codeVarID = 409; //archipelago 5 digits variable ID
const slotVarID = 410; //archipelago slot name variable ID
const itemGetEventID = 314; //the common event that will display any updated checks
const itemSendEventID = 315; //
const itemListVarID = 413; //incoming item names are pushed to this variable to display in game
const sendListVarID = 414; //outgoing item names are pushed to this variable to display in game
const runItemGetSwitchID = 3584; //if this switch is flipped, autorun event itemGetEventID.
const runItemSendSwitchID = 3585; //same
const randomItemResultID = 415;
const fungerDataNotFound = 3586; //if the fungerpelago_data.json file isn't found, abort fungerpelago character select
const gameName = "Fear & Hunger";

// I don't know enough about RPGMaker javascript to know if this is optional or not, remove if optional
const fs = require('fs');
const path = require('path');

// switchName = { //if you want a check to flip a switch, put it in here
// 	362: "OpenPhrase123",
// 	363: "test2"
// }

// get_actor_id_skill = function(id){ //if you want skills to be checks
// 	if ((id < 21 && id > 9) ||(id < 158 && id > 154)){
// 		return 1;
// 	} else if (id < 31){
// 		return 2;
// 	} else if (id < 41){
// 		return 3;
// 	} else if (id < 51){
// 		return 4;
// 	}
// 	return -1;
// }


var Rando = Rando || {}
Rando.openApClient = function(){
	console.log("opening in game " + $gamePlayer);
	Rando.client = new window.ArchipelagoModules.Client();

	client = Rando.client;

	client.messages.on("message", (content) => {
		console.log(content);
	});

	//client.login("ws://localhost", "Kerma", "Fear & Hunger")
	if ($gameVariables.value(codeVarID) == "Skip") {
		client.login($gameVariables.value(URLVarID), $gameVariables.value(slotVarID), gameName)
			.then(() => console.log("Connected to the Archipelago server!"))
			.catch(console.error);
	} else {
		client.login($gameVariables.value(URLVarID) + ":" + $gameVariables.value(codeVarID), $gameVariables.value(slotVarID), gameName)
	    .then(() => console.log("Connected to the Archipelago server!"))
	    .catch(console.error);
	}
	Rando.initializeItemArray();


	Rando.client.items.on("itemsReceived", (items, index) => {
		if (!$gameParty.inBattle()){
			Rando.checkForItems();
		}
	});

	//Rando.client.deathEvents.on("deathReceived", (items, index) => {
	//	Rando.deathlink();
	//});


	Rando.client.items.on("hintsInitialized", (items, index) => {
		console.log('Archipelago hints have been initialized.')
	});

	/*Rando.client.messages.on("itemSent", (text) => {
		var textArray = text.split(",");
		console.log(textArray);
		console.log('heya');
		$gameMessage.add(text);
		if (item.receiver.name == client.players.self.name){
			$gameVariables._data[itemListVarID].push(item.name);
		}
	});*/
}



Rando.initializeItemArray = function(){
	if (!$gamePlayer.APItemsReceived) {
		$gamePlayer.APItemsReceived = {};
	}
	$gameVariables._data[itemListVarID] = []
}

Rando.initializeItemGameArray = function(player){
	if (!$gamePlayer.APItemsReceived[player]) {
		$gamePlayer.APItemsReceived[player] = {};
	}
}



Rando.checkForItems = function(){
	client.items.received.forEach((item) => {
		//console.log(item.name.length);
			var playerId = item.receiver;
			Rando.initializeItemArray();
			Rando.initializeItemGameArray(playerId);
			if (!$gamePlayer.APItemsReceived[playerId][item.locationId]){
				var get = item.id;
				//console.log("Getting Item");
				$gameParty._receivedItemName = 0;
				// Armour 0 - 999
				if (get < 1000){
					$gameParty.gainItem($dataArmors[get], 1);
					$gameParty._receivedItemName = $dataArmors[get].name;
					//for symbols, add "'[' + $dataArmors[get].iconIndex + ']' + " in the line below
					$gameVariables._data[itemListVarID].push($dataArmors[get].name);
				}
				// Weapons: 1001-1999
				if (get > 1000 && get < 2000){
					$gameParty.gainItem($dataWeapons[get - 1000], 1);
					$gameParty._receivedItemName = $dataWeapons[get - 1000].name;
					$gameVariables._data[itemListVarID].push($dataWeapons[get - 1000].name);
				}
				// Items: 2001 - 2999
				if (get > 2000 && get < 3000){
					$gameParty.gainItem($dataItems[get - 2000], 1);
					$gameParty._receivedItemName = $dataItems[get - 2000].name;
					$gameVariables._data[itemListVarID].push($dataItems[get - 2000].name);
				}
				// Switches: 3001 - 3999
				if (get > 3000 && get < 4000){
					$gameSwitches.setValue(get - 3000,true);
					$gameParty._receivedItemName = switchName[get - 3000];
					$gameVariables._data[itemListVarID].push(switchName[get - 3000]);
				}
				// Actors?: 4001 - 4999
				if (get > 4000 && get < 5000){
					if ($gameActors.actor(get_actor_id_skill(get - 4000))){
						$gameActors.actor(get_actor_id_skill(get - 4000)).learnSkill(get - 4000);
					}
					$gameParty._receivedItemName = $dataSkills[get - 4000].name;
					$gameVariables._data[itemListVarID].push($dataSkills[get - 4000].name);
				}
				if (get == 3000){
					randomItemGet();
				}
				//this is being phased out slowly, randomization does not persist properly
				if (get > 5000 && get < 6000){
					fungerRandomizeItem(get);
				}
				// Stick and Cloth
				if (get == 6000){
					$gameParty.gainItem($dataItems[27], 1);
					$gameParty.gainItem($dataItems[8], 1);
				}
				// Multiples: 6001 - 6999
				if (get > 6000 && get < 7000){
					$gameParty.gainItem($dataItems[get - 6000], getMultiplesNumber(item.name));
					$gameVariables._data[itemListVarID].push($dataSkills[get - 6000].name);
				}
				if (get == 9999){
					console.log("The player found nothing...")
				}
				$gameSwitches.setValue(runItemGetSwitchID,true);
				$gamePlayer.APItemsReceived[playerId][item.locationId] = true;
			} else {
				//console.log("Double checking item")
					if (get < 1000){
						if (!$gameParty.hasItem($dataArmors[get])){
							$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
							Rando.itemDoubleCheck();
						}
					}
					if (get > 1000 && get < 2000){
						if (!$gameParty.hasItem($dataWeapons[get - 1000])){
							$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
							Rando.itemDoubleCheck();
						}
					}
					if (get > 2000 && get < 3000){
						if (!$gameParty.hasItem($dataItems[get - 2000])){
							$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
							Rando.itemDoubleCheck();
						}
					}
					if (get > 3000 && get < 4000){
						if (!$gameParty.members().contains($gameActors.actor(get - 3000))){
							$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
							Rando.itemDoubleCheck();
						}
					}
					if (get > 4000 && get < 5000){
						if (!$gameParty.hasItem($dataSkills[get - 4000])){
							$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
							Rando.itemDoubleCheck();
						}
					}
					if (get > 5000 && get < 6000){
						fungerRandomizeItem(get);
					}
					if (get == 6000){
						$gameParty.gainItem($dataItems[27], 1);
						$gameParty.gainItem($dataItems[8], 1);
						$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
						Rando.itemDoubleCheck();
					}
					if (get > 6000 && get < 7000){
						$gameParty.gainItem($dataItems[get - 6000], getMultiplesNumber(item.name));
						$gameVariables._data[itemListVarID].push($dataSkills[get - 6000].name);
						$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
						Rando.itemDoubleCheck();
					}
					if (get == 9999){
						console.log("The player found nothing...")
					}
			}
	});
}

// Truthfully, I do not know if this needs to be retooled for fear and hunger
// In Silver Daze (where the RPGMaker plugin originated from) i'm unsure if there are no item duplicates
// itemdoublecheck first looks to see if you have "the item", which is pointless if its something common
// Maybe look into storing how many items the player has vs how many they should have?
// This is assuming itemdoublecheck is necessary at all, which I am also not sure about
Rando.itemDoubleCheck = function(){
	client.items.received.forEach((item) => {
		var playerId = item.receiver;
		var get = (item.id);
		if (get < 1000){
			if (!$gameParty.hasItem($dataArmors[get]) && !$gameParty.isAnyMemberEquipped($dataArmors[get])){
				$gameParty.gainItem($dataArmors[get], 1);
				$gamePlayer.APItemsReceived[playerId][item.locationId] = true;
			}
		}
		if (get > 1000 && get < 2000){
			if (!$gameParty.hasItem($dataWeapons[get - 1000]) && !$gameParty.isAnyMemberEquipped($dataWeapons[get - 1000])){
				$gameParty.gainItem($dataWeapons[get - 1000], 1);
				$gamePlayer.APItemsReceived[playerId][item.locationId] = true;
			}
		}
		if (get > 2000 && get < 3000){
			if (!$gameParty.hasItem($dataItems[get - 2000])){
				$gameParty.gainItem($dataItems[get - 2000], 1);
				$gamePlayer.APItemsReceived[playerId][item.locationId] = true;
			}
		}
		if (get > 3000 && get < 4000){
			if (!$gameSwitches.value(get - 3000)){
				$gameSwitches.setValue(get - 3000,true);
				$gamePlayer.APItemsReceived[playerId][item.locationId] = false;
			}
		}
		if (get > 4000 && get < 5000){
			if (!$gameParty.hasItem($dataSkills[get - 4000]) && !$gameParty.isAnyMemberEquipped($dataSkills[get - 4000])){
				$gameActors.actor(get_actor_id_skill(get - 4000)).learnSkill(get - 4000);
				$gamePlayer.APItemsReceived[playerId][item.locationId] = true;
			}
		}
		// if (get > 5000 && get < 6000){
		// 	fungerRandomizeItem(get);
		// }
		if (get == 6000){
			$gameParty.gainItem($dataItems[27], 1);
			$gameParty.gainItem($dataItems[8], 1);
			$gamePlayer.APItemsReceived[playerId][item.locationId] = true;
		}
		if (get > 6000 && get < 7000){
			$gameParty.gainItem($dataItems[get - 6000], getMultiplesNumber(item.name));
			$gameVariables._data[itemListVarID].push($dataSkills[get - 6000].name);
			$gamePlayer.APItemsReceived[playerId][item.locationId] = true;
		}
		if (get == 9999){
			console.log("The player found nothing...")
		}
	})
}

getRand = function(drop, max) {
	return Math.floor(drop * max) + 1;
}

getMultiplesNumber = function(item) {
	var finalNumber = '';
	for (var i = item.length - 1 ; i >= 0 ; i--){
		var char = item[i];
		if (char == "x"){
			break;
		} else {
			finalNumber = item[i] + finalNumber;
		}
	}
	//console.log(finalNumber);
	return Number(finalNumber);
}

fungerDataLoad = function() {
	const basePath = process.cwd();
	const fungerPath = path.join(basePath, 'fungerpelago_data.json');
	console.log("Looking for file at path:" + fungerPath);

	if(fs.existsSync(fungerPath)) {
		console.log("Fungerpelago data found. Reading...");
		const fungerData = JSON.parse(fs.readFileSync(fungerPath, 'utf8'));
		// If variant letter is A, set the internal var to 1, etc...
		const variantMap = {"A": 1, "B": 2, "C": 3, "D": 4};
		// const characterMap = {"CharacterChoice(Mercenary)": 1, "CharacterChoice(Knight)": 2, "CharacterChoice(Dark Priest)": 3, "CharacterChoice(Outlander)": 4};
		const difficultyMap = {"Fear & Hunger": 1, "Terror & Starvation": 2, "Hard Mode": 3};
		// Have to do variantList like this because idk javascript
		const variantList = Object.keys(fungerData.Variants);
		try {
			// Set character
			console.log("Selected Character: " + fungerData.Options.Character);
				switch(fungerData.Options.Character){
					case "CharacterChoice(Mercenary)":
						$gameSwitches.setValue(246,1); // 246 = MERCENARY SELECT
						// Probably redundant but good to be sure
						$gameSwitches.setValue(242,0);
						$gameSwitches.setValue(243,0);
						$gameSwitches.setValue(244,0);
						break;
					case "CharacterChoice(Knight)":
						$gameSwitches.setValue(242,1); // 242 = KNIGHT SELECT
						$gameSwitches.setValue(246,0);
						$gameSwitches.setValue(243,0);
						$gameSwitches.setValue(244,0);
						break;
					case "CharacterChoice(Dark Priest)":
						$gameSwitches.setValue(243,1); // 243 = DARK PRIEST SELECT
						$gameSwitches.setValue(242,0);
						$gameSwitches.setValue(246,0);
						$gameSwitches.setValue(244,0);
						break;
					case "CharacterChoice(Outlander)":
						$gameSwitches.setValue(244,1); // 244 = OUTLANDER SELECT
						$gameSwitches.setValue(242,0);
						$gameSwitches.setValue(243,0);
						$gameSwitches.setValue(246,0);
						break;
				}
			// Set difficulty
			switch(fungerData.Options.Difficulty){
				case "DifficultyChoice(Fear And Hunger)":
					$gameVariables.setValue(418, 1);
					break;
				case "DifficultyChoice(Terror And Starvation)":
					$gameVariables.setValue(418, 2);
					break;
				case "DifficultyChoice(Hard Mode)":
					$gameVariables.setValue(418, 3);
					break;
			}
			// Set variants
			for(var i in variantList) {
				switch(variantList[i]){
					case "Level 1 - Entrance":
						//RanLevel1_1
						$gameVariables.setValue(121, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						// If you want to double check the internal var, uncomment this
						//console.log($gameVariables.value(121))
						break;
					//case "Level 1 - Courtyard":
						// I believe this is connected to Entrance for what value it has
					case "Level 1 - Inner hall":
						//RanLevel1_3
						$gameVariables.setValue(123, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						break;
					case "Level 2 - Basement":
						//Basement_2_variable
						$gameVariables.setValue(350, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						break;
					case "Level 3 - Prisons":
						//RanLevel3
						$gameVariables.setValue(126, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						break;
					case "Level 3 - Thicket":
						//RanThicket2
						$gameVariables.setValue(133, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						break;
					case "Level 4 - Thicket":
						//RanThicket3
						$gameVariables.setValue(134, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						break;
					case "Level 4 - Caverns":
						//RanLevel4
						$gameVariables.setValue(127, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						break;
					case "Level 5 - Mines":
						//RanLevel5
						$gameVariables.setValue(128, variantMap[fungerData.Variants[variantList[i]]]);
						console.log("Set " + variantList[i] + " to " + fungerData.Variants[variantList[i]]);
						break;
				}
			}
			//These all need to be set, but they aren't randomized. I assume its because they might have cancelled variants for them during dev
			$gameVariables.setValue(124, 1);
			$gameVariables.setValue(125, 1);
			$gameVariables.setValue(129, 1);
			$gameVariables.setValue(130, 1);
			$gameVariables.setValue(131, 1);
			$gameVariables.setValue(132, 1);
			$gameVariables.setValue(135, 1);
			$gameVariables.setValue(136, 1);
			$gameVariables.setValue(208, 1);
		} catch(err) {
			console.error(err);
		}
	} else {
		console.log("Fungerpelago data not found");
		$gameSwitches.setValue(fungerDataNotFound,1);
	}
}

fungerRandomizeItem = function(itemType) {
	// The common events listed are only for reference, since this function replaces them more or less

	switch(itemType){
		// Random Minor Item - Common Event 23
		case 5001:
			$gameTemp.reserveCommonEvent(23);
			break;
		// Random Minor Book - Common Event 25
		case 5002:
			$gameTemp.reserveCommonEvent(25);
			break;
		// Random Rare Book - Common Event 26
		case 5003:
			$gameTemp.reserveCommonEvent(26);
			break;
		// Random Food Item - Common Event 52
		case 5004:
			$gameTemp.reserveCommonEvent(52);
			break;
		// Random Rare Item - Common Event 58
		case 5005:
			$gameTemp.reserveCommonEvent(58);
			break;
		// Random Alchemy - Common Event 68
		case 5006:
			$gameTemp.reserveCommonEvent(68);
			break;
		// Random Good Armor - Common Event 141
		case 5007:
			$gameTemp.reserveCommonEvent(141);
			break;
		// Random Scroll Item - Common Event 149
		case 5008:
			$gameTemp.reserveCommonEvent(149);
			break;
		// Random Rare Book (Ancient) - Common Event 178
		case 5009:
			$gameTemp.reserveCommonEvent(178);
			break;
		// Random Minor Book (Ancient) - Common Event 179
		case 5010:
			$gameTemp.reserveCommonEvent(179);
			break;
		// Random Weapon - Common Event 238
		case 5011:
			$gameTemp.reserveCommonEvent(238);
			break;
		// Random Minor Weapon - Common Event 239
		case 5012:
			$gameTemp.reserveCommonEvent(239);
			break;
		// case 5013:
			// break;
		// Guard Loot - Common Event 253
		case 5014:
			$gameTemp.reserveCommonEvent(253);
			break;
		// Lizardman Loot - Common Event 254
		case 5015:
			$gameTemp.reserveCommonEvent(254);
			break;
		// Lord of Flies Loot - Common Event 255
		case 5016:
			$gameTemp.reserveCommonEvent(255);
			break;
		// Yellow Mage Loot - Common Event 256
		case 5017:
			$gameTemp.reserveCommonEvent(256);
			break;
		default:
			console.log("ERROR: FungerRandomizeItem was called with improper ID")
			break;
	}
}

foundLocations = []

gain = function(item) {//Run this as a script in game with the location name as the parameter.
		foundLocations.push(item)
		var get = -1;
		console.log($gamePlayer.locationsRaw)
		for(const i of $gamePlayer.locationsRaw){
			if (i.locationName == item){
				get = i.locationId;
				break;
			}
		}
		console.log("sent location " + item + " with ID " + get);
		//Ask the client to send the item in question
		//We can do this by storing all of the items that are received by the player in an array, then checking every couple frames if that item has been sent/received.
		//This will prevent duplicates, as well as "duds" that don't send, if the player loses connection with the client.
		//If the game isn't Archipelago, then we'll give the item to the player through normal means.
		//We should also error log if the game isn't connected to the client.
		Rando.client.check(get);
		if ($gamePlayer.locationScout[get].receiver.name !== client.players.self.name && $gamePlayer.locationScout[get].receiver.name !== undefined ||
		    $gamePlayer.locationScout[get].game !== gameName){
			if ($gamePlayer.locationScout[get].receiver.name == undefined){
				$gameVariables._data[sendListVarID].push($gamePlayer.locationScout[get].name + ' for ' + 'someone else');
			}else{
				//console.log($gameVariables._data[sendListVarID]);
				$gameVariables._data[sendListVarID].push($gamePlayer.locationScout[get].name + ' for ' + $gamePlayer.locationScout[get].receiver.name);
			}
			$gameSwitches.setValue(runItemGetSwitchID,true);

		}
		if ($gamePlayer.locationScout[get].offline){
			var id = $gamePlayer.locationScout[get].id;
				$gameParty._receivedItemName = 0;
				if (id < 1000){
					$gameParty.gainItem($dataArmors[id], 1);
					$gameParty._receivedItemName = $dataArmors[id].name;
					$gameVariables._data[itemListVarID].push($dataArmors[id].name);
				}
				if (id > 1000 && id < 2000){
					$gameParty.gainItem($dataWeapons[id - 1000], 1);
					$gameParty._receivedItemName = $dataWeapons[id - 1000].name;
					$gameVariables._data[itemListVarID].push($dataWeapons[id - 1000].name);
				}
				if (id > 2000 && id < 3000){
					$gameParty.gainItem($dataItems[id - 2000], 1);
					$gameParty._receivedItemName = $dataItems[id - 2000].name;
					$gameVariables._data[itemListVarID].push($dataItems[id - 2000].name);
				}
				if (id > 3000 && id < 4000){
					$gameSwitches.setValue(id - 4000,true);
					$gameParty._receivedItemName = switchName[id - 4000];
					$gameVariables._data[itemListVarID].push(switchName[id - 4000]);
				}
				if (id > 4000 && id < 5000){
					$gameParty.gainItem($dataSkills[id - 4000], 1);
					$gameParty._receivedItemName = $dataSkills[id - 4000].name;
					$gameVariables._data[itemListVarID].push($dataSkills[id - 4000].name);
				}
				if (get > 5000){
					fungerRandomizeItem(get);
				}
				$gameTemp.reserveCommonEvent(itemGetEventID);
			}
}
Rando.initializeLocationScout = function(){ //locationScout is basically a way to get all info from any check.
	// Initialize variables
	$gameVariables.setValue(414, []);

	$gamePlayer.locationScout = $gamePlayer.locationScout || []
	$gamePlayer.locationsRaw.forEach((item) => {
         $gamePlayer.locationScout[item.locationId] = {};
         $gamePlayer.locationScout[item.locationId]['id'] = item.id;
         $gamePlayer.locationScout[item.locationId]['locationGame'] = item.locationGame;
         $gamePlayer.locationScout[item.locationId]['locationId'] = item.locationId;
         $gamePlayer.locationScout[item.locationId]['locationName'] = item.locationName;
         $gamePlayer.locationScout[item.locationId]['name'] = item.name;
         $gamePlayer.locationScout[item.locationId]['filler'] = item.filler;
         $gamePlayer.locationScout[item.locationId]['flags'] = item.flags;
         $gamePlayer.locationScout[item.locationId]['game'] = item.game;
         $gamePlayer.locationScout[item.locationId]['progression'] = item.progression;
         $gamePlayer.locationScout[item.locationId]['receiver'] = item.receiver;
         $gamePlayer.locationScout[item.locationId]['sender'] = item.sender;
         $gamePlayer.locationScout[item.locationId]['trap'] = item.trap;
         $gamePlayer.locationScout[item.locationId]['useful'] = item.useful;
})
	Object.entries(Location).forEach((place) => {
		if (!$gamePlayer.locationScout[place[1]]) {
			$gamePlayer.locationScout[place[1]] = {};
			$gamePlayer.locationScout[place[1]]['id'] = randoItem.id;
			$gamePlayer.locationScout[place[1]]['locationGame'] = gameName;
			$gamePlayer.locationScout[place[1]]['locationId'] = place[1];
			$gamePlayer.locationScout[place[1]]['locationName'] = place[0];
			$gamePlayer.locationScout[place[1]]['name'] = randoItem.name;
			$gamePlayer.locationScout[place[1]]['filler'] = true;
			$gamePlayer.locationScout[place[1]]['flags'] = [];
			$gamePlayer.locationScout[place[1]]['game'] = gameName;
			$gamePlayer.locationScout[place[1]]['progression'] = false;
			$gamePlayer.locationScout[place[1]]['receiver'] = client.name;
			$gamePlayer.locationScout[place[1]]['sender'] = client.name;
			$gamePlayer.locationScout[place[1]]['trap'] = false;
			$gamePlayer.locationScout[place[1]]['useful'] = false;
			$gamePlayer.locationScout[place[1]]['offline'] = true;
		} else {
		}
	})
	Object.freeze($gamePlayer.locationScout);
};
// Initialize every time the player loads the game
var _Scene_Load_onLoadSuccess = Scene_Load.prototype.onLoadSuccess;
Scene_Load.prototype.onLoadSuccess = function() {
		// Call original engine behaviour first
		_Scene_Load_onLoadSuccess.call(this);

		// This is a bit janky because it stops all game execution until it finishes, but notably
		// other things like autorunning messages have priority over it.
		// Is there a better way?
		$gameTemp.reserveCommonEvent(317);
		// TODO: Add a double check for fungerpelago_data.json mismatch
};

victory = function(){
	Rando.client.goal()
};
