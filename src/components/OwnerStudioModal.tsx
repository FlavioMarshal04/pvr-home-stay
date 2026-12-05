import { RotateCcw, Upload, X } from 'lucide-react';
import React, { useState } from 'react';
import { useProperty } from '../context/PropertyContext';

type StudioTab = 'business' | 'rooms' | 'packages' | 'virtual360';

export function OwnerStudioModal() {
  const {
    language,
    t,
    propertyData,
    updatePropertyData,
    resetPropertyData,
    ownerStudioOpen,
    setOwnerStudioOpen,
  } = useProperty();

  const [activeTab, setActiveTab] = useState<StudioTab>('rooms');

  if (!ownerStudioOpen) return null;

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onResult(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.ownerStudio.title}
      className="fixed inset-0 z-50 bg-[#1E1D1B]/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => setOwnerStudioOpen(false)}
    >
      <div
        className="bg-[#FFFDF9] border border-[#DFD5C3] rounded-xl max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#FAF7F2] border-b border-[#DFD5C3] flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#1E1D1B]">
              {t.ownerStudio.title}
            </h2>
            <p className="text-xs text-[#57524A] mt-1">{t.ownerStudio.subtitle}</p>
          </div>
          <button
            type="button"
            aria-label={t.ownerStudio.close}
            onClick={() => setOwnerStudioOpen(false)}
            className="p-2 text-[#57524A] hover:text-[#1E1D1B] rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 bg-[#FAF7F2] border-b border-[#DFD5C3] flex flex-wrap gap-2">
          {(['business', 'rooms', 'packages', 'virtual360'] as StudioTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-medium rounded-t-md border-b-2 transition-colors cursor-pointer ${
                activeTab === tab
                  ? 'border-[#C4A265] text-[#1E1D1B] bg-[#FFFDF9]'
                  : 'border-transparent text-[#57524A] hover:text-[#1E1D1B]'
              }`}
            >
              {t.ownerStudio.tabs[tab]}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {activeTab === 'business' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#57524A] mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  value={propertyData.info.businessName}
                  onChange={(e) =>
                    updatePropertyData((prev) => ({
                      ...prev,
                      info: { ...prev.info, businessName: e.target.value },
                    }))
                  }
                  className="w-full h-10 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57524A] mb-1">
                  Phone Display
                </label>
                <input
                  type="text"
                  value={propertyData.info.phoneDisplay}
                  onChange={(e) =>
                    updatePropertyData((prev) => ({
                      ...prev,
                      info: { ...prev.info, phoneDisplay: e.target.value },
                    }))
                  }
                  className="w-full h-10 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#57524A] mb-1">
                  Address
                </label>
                <input
                  type="text"
                  value={propertyData.info.address}
                  onChange={(e) =>
                    updatePropertyData((prev) => ({
                      ...prev,
                      info: { ...prev.info, address: e.target.value },
                    }))
                  }
                  className="w-full h-10 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57524A] mb-1">
                  WhatsApp Digits
                </label>
                <input
                  type="text"
                  value={propertyData.info.whatsappNumber}
                  onChange={(e) =>
                    updatePropertyData((prev) => ({
                      ...prev,
                      info: { ...prev.info, whatsappNumber: e.target.value },
                    }))
                  }
                  className="w-full h-10 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#57524A] mb-1">
                  Plus Code
                </label>
                <input
                  type="text"
                  value={propertyData.info.plusCode}
                  onChange={(e) =>
                    updatePropertyData((prev) => ({
                      ...prev,
                      info: { ...prev.info, plusCode: e.target.value },
                    }))
                  }
                  className="w-full h-10 px-3 bg-[#FAF7F2] border border-[#DFD5C3] rounded-md text-sm"
                />
              </div>
            </div>
          )}

          {activeTab === 'rooms' && (
            <div className="space-y-6">
              {propertyData.rooms.map((room, idx) => (
                <div
                  key={room.id}
                  className="p-5 bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl space-y-4"
                >
                  <div className="font-serif text-base font-medium text-[#1E1D1B]">
                    Room #{idx + 1} ({room.name[language]})
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#57524A] mb-1">
                        Room Name ({language.toUpperCase()})
                      </label>
                      <input
                        type="text"
                        value={room.name[language]}
                        onChange={(e) =>
                          updatePropertyData((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r) =>
                              r.id === room.id
                                ? { ...r, name: { ...r.name, [language]: e.target.value } }
                                : r
                            ),
                          }))
                        }
                        className="w-full h-10 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57524A] mb-1">
                        Tariff Label / Price per Night
                      </label>
                      <input
                        type="text"
                        value={room.samplePricePerNight}
                        onChange={(e) =>
                          updatePropertyData((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r) =>
                              r.id === room.id ? { ...r, samplePricePerNight: e.target.value } : r
                            ),
                          }))
                        }
                        className="w-full h-10 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57524A] mb-1">
                        Adult Capacity
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={room.capacityAdults}
                        onChange={(e) =>
                          updatePropertyData((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r) =>
                              r.id === room.id
                                ? { ...r, capacityAdults: Number(e.target.value) || 1 }
                                : r
                            ),
                          }))
                        }
                        className="w-full h-10 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#57524A] mb-1">
                        Room Size (sq. ft.)
                      </label>
                      <input
                        type="number"
                        min={80}
                        max={2000}
                        value={room.roomSizeSqFt}
                        onChange={(e) =>
                          updatePropertyData((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r) =>
                              r.id === room.id
                                ? { ...r, roomSizeSqFt: Number(e.target.value) || 150 }
                                : r
                            ),
                          }))
                        }
                        className="w-full h-10 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-[#57524A] mb-1">
                        Description ({language.toUpperCase()})
                      </label>
                      <textarea
                        rows={2}
                        value={room.description[language]}
                        onChange={(e) =>
                          updatePropertyData((prev) => ({
                            ...prev,
                            rooms: prev.rooms.map((r) =>
                              r.id === room.id
                                ? {
                                    ...r,
                                    description: { ...r.description, [language]: e.target.value },
                                  }
                                : r
                            ),
                          }))
                        }
                        className="w-full p-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'packages' && (
            <div className="space-y-5">
              {propertyData.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-5 bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <div>
                    <label className="block text-xs font-medium text-[#57524A] mb-1">
                      Package Name ({language.toUpperCase()})
                    </label>
                    <input
                      type="text"
                      value={pkg.title[language]}
                      onChange={(e) =>
                        updatePropertyData((prev) => ({
                          ...prev,
                          packages: prev.packages.map((p) =>
                            p.id === pkg.id
                              ? { ...p, title: { ...p.title, [language]: e.target.value } }
                              : p
                          ),
                        }))
                      }
                      className="w-full h-10 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57524A] mb-1">
                      Package Price Label
                    </label>
                    <input
                      type="text"
                      value={pkg.samplePrice}
                      onChange={(e) =>
                        updatePropertyData((prev) => ({
                          ...prev,
                          packages: prev.packages.map((p) =>
                            p.id === pkg.id ? { ...p, samplePrice: e.target.value } : p
                          ),
                        }))
                      }
                      className="w-full h-10 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#57524A] mb-1">
                      Package Description ({language.toUpperCase()})
                    </label>
                    <textarea
                      rows={2}
                      value={pkg.description[language]}
                      onChange={(e) =>
                        updatePropertyData((prev) => ({
                          ...prev,
                          packages: prev.packages.map((p) =>
                            p.id === pkg.id
                              ? {
                                  ...p,
                                  description: { ...p.description, [language]: e.target.value },
                                }
                              : p
                          ),
                        }))
                      }
                      className="w-full p-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-sm"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'virtual360' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-serif text-lg font-medium text-[#1E1D1B]">
                  360° Equirectangular Photographs (Owner-Provided)
                </h3>
                {propertyData.virtualSpaces.map((space) => (
                  <div
                    key={space.id}
                    className="p-4 bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl space-y-3"
                  >
                    <div className="font-medium text-sm text-[#1E1D1B]">
                      {space.title[language]}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="url"
                        placeholder="Paste 360° panorama image URL (or upload below)..."
                        value={space.panorama360Url}
                        onChange={(e) =>
                          updatePropertyData((prev) => ({
                            ...prev,
                            virtualSpaces: prev.virtualSpaces.map((vs) =>
                              vs.id === space.id
                                ? { ...vs, panorama360Url: e.target.value }
                                : vs
                            ),
                          }))
                        }
                        className="flex-1 h-10 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-xs"
                      />
                      <label className="inline-flex items-center justify-center gap-2 px-4 h-10 bg-[#1E1D1B] text-[#FFFDF9] text-xs font-medium rounded-md cursor-pointer whitespace-nowrap">
                        <Upload className="w-3.5 h-3.5 text-[#C4A265]" aria-hidden="true" />
                        <span>Upload 360° File</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (dataUrl) => {
                              updatePropertyData((prev) => ({
                                ...prev,
                                virtualSpaces: prev.virtualSpaces.map((vs) =>
                                  vs.id === space.id
                                    ? { ...vs, panorama360Url: dataUrl }
                                    : vs
                                ),
                              }));
                            })
                          }
                        />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-4 border-t border-[#DFD5C3]">
                <h3 className="font-serif text-lg font-medium text-[#1E1D1B]">
                  Gallery Images (Replace URL or Upload)
                </h3>
                {propertyData.gallery.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#FAF7F2] border border-[#DFD5C3] rounded-xl flex flex-col sm:flex-row sm:items-center gap-3"
                  >
                    <div className="sm:w-44 text-xs font-medium text-[#1E1D1B]">
                      {item.title[language]}
                    </div>
                    <input
                      type="text"
                      value={item.image}
                      onChange={(e) =>
                        updatePropertyData((prev) => ({
                          ...prev,
                          gallery: prev.gallery.map((g) =>
                            g.id === item.id ? { ...g, image: e.target.value } : g
                          ),
                        }))
                      }
                      className="flex-1 h-9 px-3 bg-[#FFFDF9] border border-[#DFD5C3] rounded-md text-xs"
                    />
                    <label className="inline-flex items-center justify-center gap-1.5 px-3 h-9 bg-[#FFFDF9] border border-[#DFD5C3] hover:border-[#C4A265] text-xs font-medium text-[#1E1D1B] rounded-md cursor-pointer whitespace-nowrap">
                      <Upload className="w-3 h-3 text-[#A58347]" aria-hidden="true" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e, (dataUrl) => {
                            updatePropertyData((prev) => ({
                              ...prev,
                              gallery: prev.gallery.map((g) =>
                                g.id === item.id ? { ...g, image: dataUrl } : g
                              ),
                            }));
                          })
                        }
                      />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAF7F2] border-t border-[#DFD5C3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={resetPropertyData}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57524A] hover:text-[#1E1D1B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.ownerStudio.resetDefaults}</span>
            </button>
            <span className="text-xs text-[#57524A] hidden sm:inline">
              {t.ownerStudio.saveNote}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setOwnerStudioOpen(false)}
            className="px-5 py-2.5 bg-[#1E1D1B] hover:bg-[#33302C] text-[#FFFDF9] text-xs font-medium rounded-md transition-colors cursor-pointer"
          >
            {t.ownerStudio.close}
          </button>
        </div>
      </div>
    </div>
  );
}
