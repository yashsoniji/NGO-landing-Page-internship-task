import React from "react";
import {
  Facebook,
  PhoneCall,
  Instagram,
  Twitter,
  Linkedin,
  MapPin,
} from "lucide-react";

function Footer() {
  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 md:px-12 mt-10 mb-5">
      <div className="flex flex-col md:flex-row items-center gap-2 text-sm text-gray-800">
        <div className="flex items-center gap-2">
          <PhoneCall className="w-4 h-4" />
          <p>+91 97548 96710</p>
        </div>
        <div className="flex items-center gap-2 md:ml-6">
          <MapPin className="w-4 h-4" />
          <p>Vaishali Nagar, Sector 20</p>
        </div>
      </div>
      <div className="flex gap-4 text-gray-700">
        <a href="#">
          <Instagram className="w-5 h-5" />
        </a>
        <a href="#">
          <Twitter className="w-5 h-5" />
        </a>
        <a href="#">
          <Facebook className="w-5 h-5" />
        </a>
        <a href="#">
          <Linkedin className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}

export default Footer;
