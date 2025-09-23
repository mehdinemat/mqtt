import { Grid } from "@chakra-ui/react";
import React, { useState } from "react";
import SearchLiveBar from "../../components/common/searchLiveBar";
import VideoCard from "../../components/ui/videoCard";
import { StringParam, useQueryParams, withDefault } from "use-query-params";
import useSWR from "swr";
import toPersianDigits from "../../components/common/PersianNumberConverter";
import { StreamProvider } from "../../contexts/StreamProvider";
import { getConfig } from "../../config";

const Index = () => {
  const [search, setSearch] = useState("");
  const [streamType, setStreamType] = useState([{ type: "sd", key: "" }]);

  const { data, isLoading } = useSWR(`devices`);

  const [filters, setFilters] = useQueryParams({
    group_filter: withDefault(StringParam, 3),
  });

  const filteredData =
    data &&
    data.filter((item) =>
      item.analytics[0]?.cameraname
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );

  const devices = filteredData?.flatMap((item) =>
    item?.analytics?.map((key) => key?.key)
  );

  return (
    <div>
      <SearchLiveBar
        filters={filters}
        setFilters={setFilters}
        setSearch={setSearch}
      />
      <StreamProvider
        cloudKey={getConfig()?.cloudKey}
        devices={devices}
        pollInterval={2000}
      >
        <Grid templateColumns={`repeat(${filters?.group_filter}, 1fr)`} gap={6}>
          {filteredData?.flatMap((item) =>
            item?.analytics?.map((key) => {
              const deviceKey = key?.key;

              const currentStream =
                streamType.find((v) => v?.key === deviceKey) || {
                  key: deviceKey,
                  type: "sd",
                };

              return (
                <VideoCard
                  key={deviceKey}
                  deviceKey={deviceKey}
                  name={toPersianDigits(key?.cameraname)}
                  streamType={currentStream}
                  setStreamType={setStreamType}
                  col={filters?.group_filter}
                  cloudKey={getConfig()?.cloudKey}
                />
              );
            })
          )}
        </Grid>
      </StreamProvider>
    </div>
  );
};

export default Index;
