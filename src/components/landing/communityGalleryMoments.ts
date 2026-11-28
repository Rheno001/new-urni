export type CommunityGalleryMoment = {
  src: string;
  fullSrc: string;
  alt: string;
  caption: string;
};

const galleryPhotoUrls = [
  "d104b5e17e2062a63c3af275352a7f16",
  "964a2ea806fa8484e5a3139bb9c645d5",
  "676d3e9f113e2951ae5cff1563e4385f",
  "686d21716da072d00cbffa5a512ecc38",
  "3957bf28b836cfa7d055c67d689727cd",
  "ad28b3ab908e6bc8235c95b700cd1c81",
  "a30c801a21a125954e54a471d7496331",
  "3de5db13fc49c3ead257a32d70ed8a0f",
  "d4c1f8236aee5022c0f35f32bc11a85a",
  "30365861791f1c1f780c0e0e3ff0c550",
  "e8c34f70b2aa78d3a94e20ecd7c1974e",
  "c608d224aeaa307ff160f8443435b041",
  "eeb49ed57cb4a9263500180a5800d1ef",
  "567b61fe5d9ec6a071f1ddb6c96f1f33",
  "200f1f94923593b480a8f9450e46ea96",
  "c1e0efe8173ca679719f1e60079fe9ab",
  "9091b2570060d82a3e076592c0ac6821",
  "d8b345a83661e68e2e16360715d50e5e",
  "643a193e814e8b6f9c82e3a3b01b4be4",
  "d9a853cb0291d74896151c1250418432",
  "02262dd7fdb7a7bf2d79c86d3b39a246",
  "6e321d653e4b55a8dcfcbe433f384ca0",
  "ba07b074fa887500a9da2d4e99431269",
  "e2f2cbb8153c841b15489388f669f45b",
  "79475debe71aa4eddf0b08a5ea616b46",
  "3d41ca0803ebf348e413cd8e4f44dfc6",
  "671e3fed9977ce120126f94b2f5e7c68",
  "4cc1fb158a1c85e7def54987652d03d6",
  "76f097a2ea4ce088bd10abe2823bbbf7",
  "2d39264d1a90cf7a0150fb94f782529d",
  "4cc02bbc4ef4f7e036950ecc0f3db8ff",
  "bfa72127d9c383ed3f9cd7e4991c09b4",
  "356b9610169683f2515958c126187437",
  "74a97e247f32b896154720378d911aed",
  "9bc8060877019d2cfad290d448c06e83",
  "e6a866c2b5dda99fa8b891b3a9b6f730",
  "bb2b253e8a76588c7ea1b22ab5979bb4",
  "cf5fdd51f761fb9e7da1bd8e01232fa0",
  "bf0f79608be1b9d1f1d24c26ebee7112",
  "38c09042215d35bd2c70e42148a7fae9",
];

export const defaultGalleryMoments: CommunityGalleryMoment[] =
  galleryPhotoUrls.map((photoId, index) => {
    const photoNumber = String(index + 2).padStart(2, "0");

    return {
      src: `https://images.pixieset.com/654031621/${photoId}-medium.JPG`,
      fullSrc: `https://images.pixieset.com/654031621/${photoId}-large.JPG`,
      alt: `Rise Up Patriots Conference 3.0 event photo ${photoNumber}`,
      caption: `Conference 3.0 · Photo ${photoNumber}`,
    };
  });
