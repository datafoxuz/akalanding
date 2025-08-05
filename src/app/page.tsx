"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

import { getPlatformType } from "@/utils";

import {
  LogoIcon,
  HeadsetIcon,
  ArrowUpRightIcon,
  HomeLocationTimeIcon,
  SeatTicketPeopleIcon,
  UserShareMoneyIcon,
  CrownThunderTreeIcon,
  QRIcon,
  AppStoreLinkIcon,
  PlayMarketLinkIcon,
  TelegramIcon,
  InstagramIcon,
  LinkedinIcon,
  FacebookIcon,
} from "@/assets/icons";

import {
  ClassSelectPhoneImage,
  DecorBlueBallImage,
  DecorLaughSmileImage,
  DecorLikeImage,
  DecorLogo2Image,
  DecorLogoImage,
  DecorThumbUpImage,
  DecorYellowBall,
  HeroPhoneAltImage,
  HeroPhoneImage,
  LocationImage,
  LocationPhoneImage,
  OrderTaxiPhoneImage,
  PhonesBehindCarImage,
  PhonesImage,
  RoadCar,
  Road1,
  Road2,
  Road3,
  Road4,
  RoadLine1,
  RoadLine2,
  RoadLine3,
  RoadLine4,
  SeatSelectPhoneImage,
} from "@/assets/images";
import Image from "next/image";

import styles from "./styles.module.css";

const APP_STORE_LINK =
  "https://play.google.com/store/apps/details?id=com.rtholdings.rttaxi";

const PLAY_MARKET_LINK = "https://apps.apple.com/uz/app/aka-taxi/id6446449252";

export default function Home() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-49% 0px -49% 0px" });

  const [platform, setPlatform] = useState<string>();
  const [mobileVisible, setMobileVisible] = useState(false);
  const [isInView, setInView] = useState(inView);

  useEffect(() => {
    if (mobileVisible) {
      setInView(inView);
    }
  }, [mobileVisible, inView]);

  useEffect(() => {
    setPlatform(getPlatformType());
    setTimeout(() => setMobileVisible(true), 500);
  }, []);

  return (
    <div className="!relative">
      <motion.div
        className="sticky top-0 z-20 bg-[#ffffffcc] backdrop-blur-[20px]"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="max-w-screen-xl px-6 sm:px-8 py-5 mx-auto flex justify-between">
          <div className="flex items-center gap-10">
            <LogoIcon />
            <div className="hidden md:flex gap-8 text-sm font-medium">
              <Link
                href={platform === "ios" ? APP_STORE_LINK : PLAY_MARKET_LINK}
                className="hover:underline"
              >
                Haydovchi bo’lish
              </Link>
              <Link href="#about" className="hover:underline">
                Biz haqimizda
              </Link>
            </div>
          </div>
          <a
            href="tel:+998 (99) 921 11 66"
            className="flex px-4 py-3 sm:px-8 sm:py-4.5 items-center gap-3 rounded-xl text-sm font-medium text-gray-950 bg-mercury hover:bg-shaft hover:text-white duration-200"
          >
            <HeadsetIcon />
            +998 (99) 921 11 66
          </a>
        </div>
      </motion.div>

      <motion.div className="max-w-screen-xl px-6 md:px-8 mt-10 lg:mt-24 mx-auto flex flex-col lg:flex-row justify-between gap-6 sm:0 lg:gap-12">
        <motion.div
          className="lg:max-w-2xl lg:w-full flex flex-shrink-0 flex-col text-3xl sm:text-5xl md:text-7xl font-medium"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-silver">Viloyatlarga taksini</div>
          <div className={styles.animated_hero_texts_wrapper}>
            <span>
              qulay narxda <br />
              bir necha daqiqada <br />
              pitakka bormasdan
            </span>
          </div>
          <div className="text-silver">toping</div>
        </motion.div>
        <motion.div
          className="max-w-90 w-full lg:pt-6 flex flex-col gap-8"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="text-silver text-sm	md:text-xl">
            Viloyatga qatnaydigan yo’lovchilarga qulaylik yaratish maqsadida
            ishlab chiqilgan milliy taksi xizmati hisoblanadi.
          </div>
          <a
            href={platform === "ios" ? APP_STORE_LINK : PLAY_MARKET_LINK}
            className="group px-8 py-4.5 w-fit flex items-center gap-3 rounded-xl text-sm font-medium text-gray-950 bg-accent text-white transition-all ease duration-200 hover:bg-shaft"
          >
            Dasturni yuklash{" "}
            <span className="group-hover:animate-arrow">
              <ArrowUpRightIcon />
            </span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
      >
        <AnimatePresence>
          <div className="group xl:pt-23 h-[450px] md:h-[800px]  xl:h-auto mx-auto w-fit scale-[0.4] md:scale-75 xl:scale-100 origin-top ">
            <div ref={ref} className="relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-108 aspect-square border border-slate border-opacity-5 rounded-full" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-165 aspect-square border border-slate border-opacity-10 rounded-full" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-222 aspect-square border border-slate border-opacity-12 rounded-full" />
              <motion.div
                style={{
                  translateX: isInView ? "-30%" : 0,
                  translateY: "160px",
                }}
                className="relative z-10 transition ease duration-500 ease-custom"
              >
                <Image
                  unoptimized
                  width={380}
                  src={HeroPhoneImage}
                  alt="phone"
                />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? "15%" : "-40%",
                  translateY: "-50%",
                }}
                className="absolute w-[280px] z-1 top-1/2 left-1/2 transition ease duration-500 ease-custom"
              >
                <Image unoptimized src={HeroPhoneAltImage} alt="phone" />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? 300 : 382,
                  translateY: isInView ? 190 : 160,
                }}
                className="transition ease duration-500 ease-custom"
              >
                <Image
                  unoptimized
                  width={22}
                  height={22}
                  src={DecorBlueBallImage}
                  alt="decor"
                />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? -260 : -150,
                  translateY: isInView ? -90 : -150,
                }}
                className="transition ease duration-500 ease-custom"
              >
                <Image
                  unoptimized
                  width={121}
                  height={121}
                  src={DecorLaughSmileImage}
                  alt="decor"
                />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? -500 : -350,
                  translateY: "-250px",
                }}
                className="absolute top-1/2 left-1/2 transition ease duration-500 ease-custom"
              >
                <Image
                  unoptimized
                  width={156}
                  height={156}
                  src={DecorLikeImage}
                  alt="decor"
                />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? 530 : 520,
                  translateY: isInView ? -310 : -300,
                }}
                className="transition ease duration-500 ease-custom"
              >
                <Image
                  unoptimized
                  width={159}
                  height={159}
                  src={DecorThumbUpImage}
                  alt="decor"
                />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? 434 : 400,
                  translateY: isInView ? -900 : -780,
                }}
                className="transition ease duration-500 ease-custom"
              >
                <Image
                  width={22}
                  height={22}
                  src={DecorYellowBall}
                  alt="decor"
                />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? -500 : -100,
                  translateY: isInView ? -50 : -100,
                  rotate: isInView ? 0 : 40,
                }}
                className="absolute top-1/2 left-1/2 transition ease duration-500 ease-custom"
              >
                <Image
                  unoptimized
                  width={131}
                  height={131}
                  src={DecorLogoImage}
                  alt="decor"
                />
              </motion.div>
              <motion.div
                style={{
                  translateX: isInView ? 360 : -100,
                  translateY: isInView ? -200 : -100,
                  rotate: isInView ? 0 : -50,
                }}
                className="absolute top-1/2 left-1/2 transition ease duration-500 ease-custom"
              >
                <Image
                  unoptimized
                  width={131}
                  height={131}
                  src={DecorLogo2Image}
                  alt="decor"
                />
              </motion.div>
            </div>
          </div>
        </AnimatePresence>
        <Image
          src={Road1}
          alt="first road"
          className="absolute -bottom-[10.5%] left-[31%]"
        />
        <Image
          src={RoadLine1}
          alt="first road line"
          className="absolute -bottom-[10.5%] left-[33.5%]"
        />
      </motion.div>

      <div
        id="about"
        className="py-10 md:py-31 mx-auto w-full bg-haze scroll-mt-20 sm:scroll-mt-23 relative"
      >
        <div className="relative max-w-screen-xl px-6 md:px-20 xl:px-38 mx-auto flex flex-col-reverse md:justify-center md:flex-row md:items-center gap-4 lg:gap-12">
          <Image
            unoptimized
            width={440}
            src={LocationPhoneImage}
            alt="phone"
            className="mx-auto z-1 w-[340px] md:w-[408px] lg:w-[440px] md:mx-0"
          />
          <div className="md:max-w-md flex flex-col gap-4">
            <div className="h-[32px] md:h-auto scale-[0.45] md:scale-100 origin-left">
              <HomeLocationTimeIcon />
            </div>
            <div className="text-4xl leading-tight">Uydan uygacha</div>
            <div className="text-cod leading-relaxed">
              Siz Aka Taxi ilovasi orqali taksi topsangiz, taksist sizni turgan
              joyingizdan, bormoqchi bo’lgan manzilingizgacha olib boradi ya’ni
              pitakkacha yoki pitakdan uyingizgacha qo’shimcha transport
              vositasidan foydalanishingiz shart emas.
            </div>
          </div>
        </div>

        <Image
          src={Road2}
          alt="first road"
          className="absolute -bottom-[14%] left-[31%]"
        />
        <Image
          src={RoadLine2}
          alt="first road line"
          className="absolute -bottom-[14%] left-[33.5%]"
        />
        <Image
          src={RoadCar}
          alt="car"
          className="absolute -top-[17%] left-[46.5%] z-50"
        />
      </div>

      <div className="py-10 md:py-31 mx-auto w-full relative z-10">
        <div className="max-w-screen-xl px-6 md:px-20 xl:px-38 mx-auto flex flex-col-reverse md:justify-center md:flex-row md:items-center gap-4 lg:gap-12">
          <Image
            unoptimized
            width={440}
            src={SeatSelectPhoneImage}
            alt="phone"
            className="mx-auto w-[340px] md:w-[408px] lg:w-[440px] md:mx-0"
          />
          <div className="md:max-w-md flex flex-col gap-4 md:-order-1">
            <div className="h-[32px] md:h-auto scale-[0.45] md:scale-100 origin-left">
              <SeatTicketPeopleIcon />
            </div>
            <div className="text-4xl leading-tight">O‘rindiq tanlash</div>
            <div className="text-cod leading-relaxed">
              Siz old o’rindiqda ketasizmi yoki orqa o’rindiqni afzal
              ko’rasizmi? Ilova orqali 4 ta o’rindiqdan istalgan birini yoki bir
              nechtasini tanlashingiz mumkin.
            </div>
          </div>
        </div>
        <Image
          src={Road3}
          alt="first road"
          className="absolute -bottom-[14%] left-[31%]"
        />
        <Image
          src={RoadLine3}
          alt="first road line"
          className="absolute -bottom-[14%] left-[33.5%]"
        />
      </div>

      <div className="py-10 md:py-31 mx-auto w-full bg-haze relative">
        <div className="max-w-screen-xl px-6 md:px-20 xl:px-38 mx-auto flex flex-col-reverse md:justify-center md:flex-row md:items-center gap-4 lg:gap-12">
          <Image
            unoptimized
            width={440}
            src={ClassSelectPhoneImage}
            alt="phone"
            className="mx-auto w-[340px] md:w-[408px] lg:w-[440px] md:mx-0"
          />
          <div className="md:max-w-md flex flex-col gap-4">
            <div className="h-[32px] md:h-auto scale-[0.45] md:scale-100 origin-left">
              <CrownThunderTreeIcon />
            </div>
            <div className="text-4xl leading-tight">
              Mashina klassini tanlash
            </div>
            <div className="text-cod leading-relaxed">
              Ilovadan mashina buyurtma qilishda 4 ta klassdan (yo’l-yo’lakay,
              standart, komfort, biznes) o’zingizga qulay bo’lganini tanlaysiz.
              Klasslar bir-biridan narxi va mashina modellari bilan farq qiladi.
            </div>
          </div>
        </div>

        <Image
          src={Road4}
          alt="first road"
          className="absolute -bottom-[14%] left-[31%]"
        />
        <Image
          src={RoadLine4}
          alt="first road line"
          className="absolute -bottom-[14%] left-[33.5%]"
        />
      </div>

      <div className="py-10 md:py-31 mx-auto w-full relative">
        <div className="max-w-screen-xl px-6 md:px-20 xl:px-38 mx-auto flex flex-col-reverse md:justify-center md:flex-row md:items-center gap-4 lg:gap-12">
          <Image
            unoptimized
            width={440}
            src={OrderTaxiPhoneImage}
            alt="phone"
            className="mx-auto w-[340px] md:w-[408px] lg:w-[440px] md:mx-0"
          />
          <div className="md:max-w-md flex flex-col gap-4 md:-order-1">
            <div className="h-[32px] md:h-auto scale-[0.45] md:scale-100 origin-left">
              <UserShareMoneyIcon />
            </div>
            <div className="text-4xl leading-tight">
              Do‘stimga taksi xizmati
            </div>
            <div className="text-cod leading-relaxed">
              Ilova yordamida o’zingizga, shuningdek biror yaqiningizga ham
              taksi buyurtma qilib berishingiz mumkin.
            </div>
          </div>
        </div>

        <Image
          src={Road1}
          alt="first road"
          className="absolute -bottom-[16%] left-[47%]"
        />
        <Image
          src={RoadLine1}
          alt="first road line"
          className="absolute -bottom-[16%] left-[49.5%]"
        />
      </div>

      <div className="mx-auto px-6 lg:px-20 grid place-items-center z-50 relative">
        <div className="relative pb-[250px] max-w-screen-xl w-full sm:80 py-6 lg:py-18 xl:py-44 xl:px-18 flex flex-col gap-6 bg-gradient-to-r from-[#FF4D01] from-5% to-[#FF4D01] to-95% rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 sm:gap-6 px-6 sm:px-6 xl:px-0">
            <div className="scale-50 lg:scale-100 origin-top-left w-24 lg:w-fit h-24 lg:h-fit">
              <QRIcon />
            </div>
            <div className="max-w-80 flex flex-col gap-2 lg:gap-5 text-white">
              <div className="text-2xl sm:text-4xl md:text-5xl leading-tight">
                Ilovani <br /> yuklab oling
              </div>
              <div className="max-w-xl text-sm lg:text-xl leading-tight">
                Ilovani yuklab olish uchun kamerangizni QR kodga qarating
              </div>
            </div>
          </div>
          <Image
            unoptimized
            height={540}
            src={PhonesImage}
            alt="phones"
            className="absolute right-8 bottom-0 h-[250px] xl:h-[540px] object-contain object-bottom ml-auto -mr-10 sm:-mr-20 md:-mr-30 -mb-4"
          />
        </div>

        <Image
          src={Road1}
          alt="first road"
          className="absolute -bottom-[49%] left-[31%]"
        />
        <Image
          src={RoadLine1}
          alt="first road line"
          className="absolute -bottom-[49%] left-[33.5%]"
        />
      </div>

      <div className="mx-auto px-6 lg:px-20 grid place-items-center mt-10 z-50 relative sm:mt-24">
        <div className="relative max-w-screen-xl w-full py-6 lg:py-16 xl:py-44 px-6 lg:px-12 xl:px-18 pb-[300px] bg-[#03045E] rounded-2xl overflow-hidden">
          <div className="flex flex-col text-white">
            <div className="text-2xl sm:text-4xl md:text-5xl leading-tight">
              Haydovchi bo‘lish
            </div>
            <div className="pt-2 max-w-102 sm:pt-4 pb-4 sm:pb-8 leading-relaxed opacity-50 text-sm sm:text-base">
              Ilovadan foydalanish uchun Play marketdan Aka Driver ilovasini
              yuklab olib, ro’yxatdan o’ting.
            </div>
            <button className="group px-8 py-4.5 w-fit flex items-center gap-3 rounded-xl text-sm font-medium text-gray-950 bg-accent text-white transition-all ease duration-200 hover:bg-opacity-90">
              Ko’proq bilish
              <span className="group-hover:animate-arrow">
                <ArrowUpRightIcon />
              </span>
            </button>
          </div>
          <div className="absolute right-0 bottom-0">
            <Image
              unoptimized
              height={540}
              src={PhonesBehindCarImage}
              alt="phones"
              className="h-[320px] xl:h-[540px] w-auto object-contain object-bottom"
            />
          </div>
        </div>
        <Image
          src={Road2}
          alt="first road"
          className="absolute -bottom-[45.5%] left-[46%]"
        />
        <Image
          src={RoadLine2}
          alt="first road line"
          className="absolute -bottom-[45.5%] left-[48.5%]"
        />
      </div>

      <div className="relative max-w-screen-xl mx-auto z-50">
        <div className="p-6 sm:pt-16 sm:pb-6 px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-8 justify-between sm:flex-row">
            <div className="flex flex-col">
              <LogoIcon />
              <div className="pt-6 pb-8 max-w-80 w-full text-gray leading-tight">
                Aka Taxi — bu viloyatlararo taksi xizmati bo’lib, ilova
                yordamida viloyatlarga taksini pitakka bormasdan, istalgan
                vaqtda topishingiz mumkin.
              </div>
              <div className="flex gap-8 text-shaft text-sm font-medium leading-tight">
                <Link
                  href={platform === "ios" ? APP_STORE_LINK : PLAY_MARKET_LINK}
                  className="hover:underline"
                >
                  Haydovchi bo‘lish
                </Link>
                <Link href="#about" className="hover:underline">
                  Biz haqimizda
                </Link>
              </div>
            </div>
            <div className="flex flex-col gap-6 relative z-50">
              <div className="text-accent font-medium leading-tight">
                Get the app
              </div>
              <div className="flex flex-col gap-4">
                <Link href={APP_STORE_LINK}>
                  <AppStoreLinkIcon />
                </Link>
                <Link href={PLAY_MARKET_LINK}>
                  <PlayMarketLinkIcon />
                </Link>
              </div>
            </div>
          </div>
          <div className="pt-6 flex flex-col sm:items-center justify-between sm:flex-row gap-8 border-t border-silver">
            <div className="text-gray">
              © 2024 RT Holdings. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link href="https://t.me/akataxi" className="w-fit">
                <TelegramIcon />
              </Link>
              <Link
                href="https://www.instagram.com/akataxi.uz"
                className="w-fit"
              >
                <InstagramIcon />
              </Link>
              <Link
                href="https://www.linkedin.com/company/aka-taxi"
                className="w-fit"
              >
                <LinkedinIcon />
              </Link>
              <Link
                href="https://www.facebook.com/akataxi.ux"
                className="w-fit"
              >
                <FacebookIcon />
              </Link>
            </div>
          </div>
        </div>
        <Image
          unoptimized
          width={460}
          src={LocationImage}
          alt="location"
          className="hidden sm:block absolute bottom-0 -right-20 -z-1"
        />
      </div>
      {/*  */}
    </div>
  );
}
