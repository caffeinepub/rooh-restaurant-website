import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  // Mixins
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Types
  type Id = Nat;
  type Timestamp = Int;

  public type UserProfile = {
    name : Text;
  };

  type Reservation = {
    id : Id;
    name : Text;
    email : Text;
    phone : Text;
    date : Text;
    time : Text;
    numberOfGuests : Nat;
    specialRequests : Text;
    createdAt : Timestamp;
  };

  type EventEnquiry = {
    id : Id;
    name : Text;
    email : Text;
    phone : Text;
    eventType : Text;
    preferredDate : Text;
    guestCount : Nat;
    message : Text;
    createdAt : Timestamp;
  };

  type ContactMessage = {
    id : Id;
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    createdAt : Timestamp;
  };

  type MenuItem = {
    id : Id;
    category : Text;
    name : Text;
    description : Text;
    price : Text;
    isAvailable : Bool;
    createdAt : Timestamp;
  };

  type EventOffering = {
    id : Id;
    title : Text;
    description : Text;
    features : [Text];
    imageUrl : Text;
    createdAt : Timestamp;
  };

  type GalleryItem = {
    id : Id;
    image : Storage.ExternalBlob;
    caption : Text;
    category : Text;
    createdAt : Timestamp;
  };

  module MenuItem {
    public func compare(a : MenuItem, b : MenuItem) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  module EventOffering {
    public func compare(a : EventOffering, b : EventOffering) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  module GalleryItem {
    public func compare(a : GalleryItem, b : GalleryItem) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  // Persistent storage
  let userProfiles = Map.empty<Principal, UserProfile>();
  let reservations = Map.empty<Id, Reservation>();
  let eventEnquiries = Map.empty<Id, EventEnquiry>();
  let contactMessages = Map.empty<Id, ContactMessage>();
  let menuItems = Map.empty<Id, MenuItem>();
  let eventOfferings = Map.empty<Id, EventOffering>();
  let galleryItems = Map.empty<Id, GalleryItem>();

  // Id counters
  var nextReservationId = 1;
  var nextEnquiryId = 1;
  var nextMessageId = 1;
  var nextMenuItemId = 1;
  var nextOfferingId = 1;
  var nextGalleryItemId = 1;

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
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

  // Reservations
  public shared ({ caller }) func createReservation(name : Text, email : Text, phone : Text, date : Text, time : Text, numberOfGuests : Nat, specialRequests : Text) : async Id {
    let id = nextReservationId;
    nextReservationId += 1;
    let reservation : Reservation = {
      id;
      name;
      email;
      phone;
      date;
      time;
      numberOfGuests;
      specialRequests;
      createdAt = Time.now();
    };
    reservations.add(id, reservation);
    id;
  };

  public query ({ caller }) func getAllReservations() : async [Reservation] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view reservations");
    };
    reservations.values().toArray();
  };

  // Event Enquiries
  public shared ({ caller }) func createEventEnquiry(name : Text, email : Text, phone : Text, eventType : Text, preferredDate : Text, guestCount : Nat, message : Text) : async Id {
    let id = nextEnquiryId;
    nextEnquiryId += 1;
    let enquiry : EventEnquiry = {
      id;
      name;
      email;
      phone;
      eventType;
      preferredDate;
      guestCount;
      message;
      createdAt = Time.now();
    };
    eventEnquiries.add(id, enquiry);
    id;
  };

  public query ({ caller }) func getAllEventEnquiries() : async [EventEnquiry] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view event enquiries");
    };
    eventEnquiries.values().toArray();
  };

  // Contact Messages
  public shared ({ caller }) func createContactMessage(name : Text, email : Text, subject : Text, message : Text) : async Id {
    let id = nextMessageId;
    nextMessageId += 1;
    let contactMessage : ContactMessage = {
      id;
      name;
      email;
      subject;
      message;
      createdAt = Time.now();
    };
    contactMessages.add(id, contactMessage);
    id;
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view contact messages");
    };
    contactMessages.values().toArray();
  };

  // Menu Items
  public shared ({ caller }) func createMenuItem(category : Text, name : Text, description : Text, price : Text, isAvailable : Bool) : async Id {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create menu items");
    };
    let id = nextMenuItemId;
    nextMenuItemId += 1;
    let menuItem : MenuItem = {
      id;
      category;
      name;
      description;
      price;
      isAvailable;
      createdAt = Time.now();
    };
    menuItems.add(id, menuItem);
    id;
  };

  public query ({ caller }) func getAllMenuItems() : async [MenuItem] {
    menuItems.values().toArray().sort();
  };

  public query ({ caller }) func getMenuItemsByCategory(category : Text) : async [MenuItem] {
    let filtered = List.empty<MenuItem>();
    for (item in menuItems.values()) {
      if (Text.equal(item.category, category)) {
        filtered.add(item);
      };
    };
    filtered.toArray();
  };

  public shared ({ caller }) func updateMenuItem(id : Id, category : Text, name : Text, description : Text, price : Text, isAvailable : Bool) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update menu items");
    };
    switch (menuItems.get(id)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?existing) {
        let updated : MenuItem = {
          id;
          category;
          name;
          description;
          price;
          isAvailable;
          createdAt = existing.createdAt;
        };
        menuItems.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteMenuItem(id : Id) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete menu items");
    };
    if (not menuItems.containsKey(id)) {
      Runtime.trap("Menu item not found");
    };
    menuItems.remove(id);
  };

  // Event Offerings
  public shared ({ caller }) func createEventOffering(title : Text, description : Text, features : [Text], imageUrl : Text) : async Id {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create event offerings");
    };
    let id = nextOfferingId;
    nextOfferingId += 1;
    let offering : EventOffering = {
      id;
      title;
      description;
      features;
      imageUrl;
      createdAt = Time.now();
    };
    eventOfferings.add(id, offering);
    id;
  };

  public query ({ caller }) func getAllEventOfferings() : async [EventOffering] {
    eventOfferings.values().toArray().sort();
  };

  public shared ({ caller }) func updateEventOffering(id : Id, title : Text, description : Text, features : [Text], imageUrl : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update event offerings");
    };
    switch (eventOfferings.get(id)) {
      case (null) { Runtime.trap("Event offering not found") };
      case (?existing) {
        let updated : EventOffering = {
          id;
          title;
          description;
          features;
          imageUrl;
          createdAt = existing.createdAt;
        };
        eventOfferings.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteEventOffering(id : Id) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete event offerings");
    };
    if (not eventOfferings.containsKey(id)) {
      Runtime.trap("Event offering not found");
    };
    eventOfferings.remove(id);
  };

  // Gallery Items
  public shared ({ caller }) func createGalleryItem(image : Storage.ExternalBlob, caption : Text, category : Text) : async Id {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create gallery items");
    };
    let id = nextGalleryItemId;
    nextGalleryItemId += 1;
    let item : GalleryItem = {
      id;
      image;
      caption;
      category;
      createdAt = Time.now();
    };
    galleryItems.add(id, item);
    id;
  };

  public query ({ caller }) func getAllGalleryItems() : async [GalleryItem] {
    galleryItems.values().toArray().sort();
  };

  public query ({ caller }) func getGalleryItemsByCategory(category : Text) : async [GalleryItem] {
    let filtered = List.empty<GalleryItem>();
    for (item in galleryItems.values()) {
      if (Text.equal(item.category, category)) {
        filtered.add(item);
      };
    };
    filtered.toArray();
  };

  public shared ({ caller }) func updateGalleryItem(id : Id, caption : Text, category : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update gallery items");
    };
    switch (galleryItems.get(id)) {
      case (null) { Runtime.trap("Gallery item not found") };
      case (?existing) {
        let updated : GalleryItem = {
          id;
          image = existing.image;
          caption;
          category;
          createdAt = existing.createdAt;
        };
        galleryItems.add(id, updated);
      };
    };
  };

  public shared ({ caller }) func deleteGalleryItem(id : Id) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete gallery items");
    };
    if (not galleryItems.containsKey(id)) {
      Runtime.trap("Gallery item not found");
    };
    galleryItems.remove(id);
  };
};
