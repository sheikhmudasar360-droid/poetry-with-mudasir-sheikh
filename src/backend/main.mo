import List "mo:core/List";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  module Poem {
    public func compare(poem1 : Poem, poem2 : Poem) : Order.Order {
      Nat.compare(poem1.id, poem2.id);
    };
  };

  public type Poem = {
    id : Nat;
    title : Text;
    content : Text;
    category : Text;
    createdAt : Int;
  };

  public type PoemInput = {
    title : Text;
    content : Text;
    category : Text;
  };

  public type UserProfile = {
    name : Text;
  };

  var nextPoemId = 1;

  // Poem storage
  let poems = Map.empty<Nat, Poem>();

  // User profiles storage
  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Poem management functions
  public shared ({ caller }) func addPoem(input : PoemInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add poems");
    };

    let id = nextPoemId;
    nextPoemId += 1;

    let poem : Poem = {
      id;
      title = input.title;
      content = input.content;
      category = input.category;
      createdAt = Time.now();
    };

    poems.add(id, poem);
    id;
  };

  public shared ({ caller }) func updatePoem(id : Nat, input : PoemInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update poems");
    };

    let existingPoem = switch (poems.get(id)) {
      case (null) { Runtime.trap("Poem not found") };
      case (?poem) { poem };
    };

    let updatedPoem : Poem = {
      id;
      title = input.title;
      content = input.content;
      category = input.category;
      createdAt = existingPoem.createdAt;
    };

    poems.add(id, updatedPoem);
  };

  public shared ({ caller }) func deletePoem(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can delete poems");
    };

    let existed = poems.containsKey(id);
    poems.remove(id);
    if (not existed) {
      Runtime.trap("Poem not found");
    };
  };

  public query ({ caller }) func getPoem(id : Nat) : async ?Poem {
    poems.get(id);
  };

  public query ({ caller }) func getAllPoems() : async [Poem] {
    poems.values().toArray().sort();
  };

  public query ({ caller }) func getPoemsByCategory(category : Text) : async [Poem] {
    let filtered = poems.values().toArray().filter(
      func(poem) {
        Text.equal(poem.category, category);
      }
    );
    filtered.sort();
  };

  public query ({ caller }) func searchPoems(keyword : Text) : async [Poem] {
    let filtered = poems.values().toArray().filter(
      func(poem) {
        poem.title.contains(#text keyword) or poem.content.contains(#text keyword);
      }
    );
    filtered.sort();
  };

  let samplePoems = [
    {
      title = "Love's Whisper";
      content = "Dil ki awaz, raat ke saath, tere khayal mein kho jaata hun. Aankhon mein basi tasveer teri, har saans tere saath jeeta hun.";
      category = "Love";
    },
    {
      title = "Life's Journey";
      content = "Zindagi ek safar hai, manzilon ka intezaar nahi. Har mod par nayi kahani, naye sapno ka izhaar nahi.";
      category = "Life";
    },
    {
      title = "Silent Breeze";
      content = "Hawaaon ka sannaata, phoolon ki muskurahat mein hai. Khamoshi bhi kuch kehti hai, in mast hawaon ke saath.";
      category = "Nature";
    },
    {
      title = "Spiritual Awakening";
      content = "Ruhaniyat ki raah par, khuda ki nishaaniyan hain. Har sans mein uska jadoo, har nazar mein uski chaaniyan hain.";
      category = "Spiritual";
    },
    {
      title = "Eternal Hope";
      content = "Umeed ka diya jal raha, andheron mein bhi roshni hai. Manzil door sahi, lekin manzil ki talash hai.";
      category = "Life";
    },
    {
      title = "Nature's Symphony";
      content = "Pedon ki sar sarahat, nadiyon ki goonjti awaaz. Prakriti ka sangit hai yeh, dil ki gehraiyon tak mahsoos hota hai.";
      category = "Nature";
    },
  ];

  public shared ({ caller }) func seedPoems() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can seed poems");
    };

    let exists = not poems.isEmpty();
    if (exists) {
      Runtime.trap("Poems already seeded");
    };

    for (poemData in samplePoems.values()) {
      let id = nextPoemId;
      nextPoemId += 1;

      let poem : Poem = {
        id;
        title = poemData.title;
        content = poemData.content;
        category = poemData.category;
        createdAt = Time.now();
      };

      poems.add(id, poem);
    };
  };
};
