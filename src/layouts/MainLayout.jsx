import {
  Box,
  Button,
  Grid,
  GridItem,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
  VStack,
} from "@chakra-ui/react";
import RightSidebar from "../components/layout/RightSidebar";
import PageHeader from "../components/layout/PageHeader";

const MainLayout = ({
  children,
  title,
  header,
  isOpenEditCamera,
  onCloseEditCamera,
}) => {
  return (
    <Box p={"32px"} w={"100%"}>
      <Box w={"100%"} pr="272px">
        <PageHeader title={title || "داشبورد"} date={"۸ فروردین ۱۴۰۴، چهارشنبه_۱۲:۲۴"} />
        {header && header}
        {children}
      </Box>
      <RightSidebar />

      <Modal isOpen={isOpenEditCamera} onClose={onCloseEditCamera} size={"2xl"}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>ویرایش دوربین</ModalHeader>

          <ModalBody>
            <Text color={"gray.600"} fontSize={"14px"}>
              می‌توانید متادیتا را به دوربین ‌های خود اختصاص دهید تا راحت‌تر
              پیدا شوند
            </Text>
            <Text color={"gray.900"} fontSize={"16px"} mt={"12px"}>
              اطلاعات دوربین
            </Text>
            <Grid templateColumns="repeat(2, 1fr)" gap={6} mt={"10px"}>
              <GridItem>
                <VStack w={"100%"} alignItems={"start"}>
                  <Text fontSize={"12px"} color={"gray.600"}>
                    توضیحات
                  </Text>
                  <Input
                    placeholder="دوربین خود را به طور مختصر توضیح دهید"
                    _placeholder={{ fontSize: "xs" }}
                  />
                </VStack>
              </GridItem>
              <GridItem>
                <VStack w={"100%"} alignItems={"start"}>
                  <Text fontSize={"12px"} color={"gray.600"}>
                    رنگ نشان
                  </Text>
                  <Input placeholder="" _placeholder={{ fontSize: "xs" }} />
                </VStack>
              </GridItem>
              <GridItem>
                <VStack w={"100%"} alignItems={"start"}>
                  <Text fontSize={"12px"} color={"gray.600"}>
                    تاریخ نصب
                  </Text>
                  <Input placeholder="" _placeholder={{ fontSize: "xs" }} />
                </VStack>
              </GridItem>
              <GridItem>
                <VStack w={"100%"} alignItems={"start"}>
                  <Text fontSize={"12px"} color={"gray.600"}>
                    برند دوربین
                  </Text>
                  <Input
                    placeholder="یک برند را جستجو کنید"
                    _placeholder={{ fontSize: "xs" }}
                  />
                </VStack>
              </GridItem>
              <GridItem>
                <VStack w={"100%"} alignItems={"start"}>
                  <Text fontSize={"12px"} color={"gray.600"}>
                    آخرین نگهداری
                  </Text>
                  <Input placeholder="" _placeholder={{ fontSize: "xs" }} />
                </VStack>
              </GridItem>
              <GridItem>
                <VStack w={"100%"} alignItems={"start"}>
                  <Text fontSize={"12px"} color={"gray.600"}>
                    مدل دوربین
                  </Text>
                  <Input
                    placeholder="مدل دوربین را مشخص کنید"
                    _placeholder={{ fontSize: "xs" }}
                  />
                </VStack>
              </GridItem>
            </Grid>
          </ModalBody>

          <ModalFooter>
            <Button variant="outline" onClick={onCloseEditCamera} _focus={{ outline: 'none' }}>
              لغو تغییرات
            </Button>
            <Button colorScheme="blue" mr={3} _focus={{ outline: 'none' }} >اعمال تغییرات</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default MainLayout;
