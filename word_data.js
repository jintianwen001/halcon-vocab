// 自动生成的Halcon算子单词数据
// 共 271 个单词，按词频从高到低排序
const WORD_DATA = [
  {
    word: "model",
    phonetic: "/ˈmɒdl/",
    meaning: "模型",
    halconMeaning: "用于匹配或分类的预训练模板/网络",
    operators: ["create_shape_model", "create_shape_model_xld", "create_scaled_shape_model", "create_scaled_shape_model_xld", "create_aniso_shape_model"],
    frequency: 181,
    rank: 1
  },
  {
    word: "class",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["read_ocr_class_mlp", "write_ocr_class_mlp", "trainf_ocr_class_mlp", "do_ocr_single_class_mlp", "do_ocr_multi_class_mlp"],
    frequency: 92,
    rank: 2
  },
  {
    word: "tuple",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["read_tuple", "write_tuple", "tuple_gen_const", "tuple_gen_sequence", "tuple_rand"],
    frequency: 88,
    rank: 3
  },
  {
    word: "object",
    phonetic: "/ˈɒbdʒɪkt/",
    meaning: "对象",
    halconMeaning: "Halcon中的数据结构实例",
    operators: ["xyz_to_object_model_3d", "object_model_3d_to_xyz", "read_object_model_3d", "write_object_model_3d", "visualize_object_model_3d"],
    frequency: 60,
    rank: 4
  },
  {
    word: "clear",
    phonetic: "/klɪr/",
    meaning: "清除",
    halconMeaning: "释放内存中的对象",
    operators: ["dev_clear_window", "clear_shape_model", "clear_all_shape_models", "clear_ncc_model", "clear_all_ncc_models"],
    frequency: 57,
    rank: 5
  },
  {
    word: "image",
    phonetic: "/ˈɪmɪdʒ/",
    meaning: "图像",
    halconMeaning: "Halcon中最基本的数据类型，表示一幅灰度/彩色图像",
    operators: ["read_image", "write_image", "get_image_size", "get_image_type", "get_image_time"],
    frequency: 57,
    rank: 6
  },
  {
    word: "region",
    phonetic: "/ˈriːdʒən/",
    meaning: "区域",
    halconMeaning: "图像中的连通像素集合，是Halcon分割后的基本对象",
    operators: ["read_region", "write_region", "serialize_region", "deserialize_region", "region_to_bin"],
    frequency: 55,
    rank: 7
  },
  {
    word: "create",
    phonetic: "/kriˈeɪt/",
    meaning: "创建",
    halconMeaning: "构造一个数据结构或模型",
    operators: ["create_shape_model", "create_shape_model_xld", "create_scaled_shape_model", "create_scaled_shape_model_xld", "create_aniso_shape_model"],
    frequency: 49,
    rank: 8
  },
  {
    word: "param",
    phonetic: "/pəˈræm/",
    meaning: "参数",
    halconMeaning: "控制算法行为的设置值",
    operators: ["set_window_param", "get_window_param", "set_shape_model_param", "set_ncc_model_param", "set_deformable_model_param"],
    frequency: 48,
    rank: 9
  },
  {
    word: "shape",
    phonetic: "/ʃeɪp/",
    meaning: "形状",
    halconMeaning: "区域的几何形态特征",
    operators: ["gray_opening_shape", "gray_closing_shape", "gray_erosion_shape", "gray_dilation_shape", "fill_up_shape"],
    frequency: 40,
    rank: 10
  },
  {
    word: "read",
    phonetic: "/riːd/",
    meaning: "读取",
    halconMeaning: "从文件或设备读取数据",
    operators: ["read_image", "read_region", "read_tuple", "read_string", "read_contour_xld"],
    frequency: 30,
    rank: 11
  },
  {
    word: "write",
    phonetic: "/raɪt/",
    meaning: "写入",
    halconMeaning: "将数据保存到文件",
    operators: ["write_image", "write_region", "write_tuple", "write_string", "write_contour_xld"],
    frequency: 30,
    rank: 12
  },
  {
    word: "params",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_shape_model_params", "determine_shape_model_params", "get_ncc_model_params", "get_deformable_model_params", "get_local_deformable_model_params"],
    frequency: 25,
    rank: 13
  },
  {
    word: "code",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_bar_code_model", "find_bar_code", "get_bar_code_object", "get_bar_code_result", "get_bar_code_param"],
    frequency: 25,
    rank: 14
  },
  {
    word: "metrology",
    phonetic: "/mɪˈtrɒlədʒi/",
    meaning: "计量",
    halconMeaning: "精密几何测量",
    operators: ["create_metrology_model", "set_metrology_model_param", "get_metrology_model_param", "set_metrology_object_param", "get_metrology_object_param"],
    frequency: 25,
    rank: 15
  },
  {
    word: "data",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["send_data", "receive_data", "create_calib_data", "set_calib_data_cam_param", "set_calib_data_observ_points"],
    frequency: 24,
    rank: 16
  },
  {
    word: "contour",
    phonetic: "/ˈkɒntʊr/",
    meaning: "轮廓",
    halconMeaning: "XLD轮廓，亚像素精度的边缘表示",
    operators: ["read_contour_xld", "write_contour_xld", "gen_region_contour_xld", "get_region_contour", "gen_contour_polygon_xld"],
    frequency: 23,
    rank: 17
  },
  {
    word: "gray",
    phonetic: "/ɡreɪ/",
    meaning: "灰度",
    halconMeaning: "图像的亮度信息",
    operators: ["gray_opening_shape", "gray_closing_shape", "gray_opening_rect", "gray_closing_rect", "gray_erosion_shape"],
    frequency: 23,
    rank: 18
  },
  {
    word: "trans",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["linear_trans_color", "trans_from_rgb", "trans_to_rgb", "lut_trans", "affine_trans_image"],
    frequency: 23,
    rank: 19
  },
  {
    word: "find",
    phonetic: "/faɪnd/",
    meaning: "查找",
    halconMeaning: "在图像中搜索匹配的目标",
    operators: ["find_shape_model", "find_shape_models", "find_scaled_shape_model", "find_scaled_shape_models", "find_aniso_shape_model"],
    frequency: 23,
    rank: 20
  },
  {
    word: "select",
    phonetic: "/sɪˈlekt/",
    meaning: "选择",
    halconMeaning: "根据条件筛选区域",
    operators: ["select_shape", "select_shape_std", "select_shape_proto", "select_region", "select_region_point"],
    frequency: 20,
    rank: 21
  },
  {
    word: "contours",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_contours_skeleton_xld", "select_contours_xld", "split_contours_xld", "union_contours_xld", "union_collinear_contours_xld"],
    frequency: 20,
    rank: 22
  },
  {
    word: "descriptor",
    phonetic: "/dɪˈskrɪptər/",
    meaning: "描述子",
    halconMeaning: "用于描述图像特征的向量",
    operators: ["create_descriptor_model", "find_descriptor_model", "get_descriptor_model_params", "set_descriptor_model_param", "get_descriptor_model_origin"],
    frequency: 19,
    rank: 23
  },
  {
    word: "measure",
    phonetic: "/ˈmeʒər/",
    meaning: "测量",
    halconMeaning: "对图像中的几何特征进行精密测量",
    operators: ["measure_profile_sheet_of_light", "add_metrology_object_circle_measure", "add_metrology_object_ellipse_measure", "add_metrology_object_line_measure", "add_metrology_object_rectangle2_measure"],
    frequency: 19,
    rank: 24
  },
  {
    word: "deformable",
    phonetic: "/dɪˈfɔːrməbl/",
    meaning: "可变形",
    halconMeaning: "允许形状在一定范围内变化的匹配",
    operators: ["create_deformable_model", "create_deformable_model_xld", "find_deformable_model", "find_deformable_models", "get_deformable_model_params"],
    frequency: 18,
    rank: 25
  },
  {
    word: "calib",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_planar_calib_deformable_model", "create_calib_data", "set_calib_data_cam_param", "set_calib_data_observ_points", "get_calib_data"],
    frequency: 18,
    rank: 26
  },
  {
    word: "distance",
    phonetic: "/ˈdɪstəns/",
    meaning: "距离",
    halconMeaning: "点或几何对象之间的空间间隔",
    operators: ["distance_transform", "distance_contours_xld", "distance_pc", "distance_cc", "distance_cc_min"],
    frequency: 17,
    rank: 27
  },
  {
    word: "models",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["find_shape_models", "find_scaled_shape_models", "find_aniso_shape_models", "clear_all_shape_models", "find_ncc_models"],
    frequency: 17,
    rank: 28
  },
  {
    word: "dev",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_open_window", "dev_close_window", "dev_display", "dev_set_color", "dev_set_draw"],
    frequency: 16,
    rank: 29
  },
  {
    word: "moments",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["moments_region_2nd", "moments_region_2nd_invar", "moments_region_2nd_rel_invar", "moments_region_3rd", "moments_region_central"],
    frequency: 15,
    rank: 30
  },
  {
    word: "points",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_region_points", "get_region_points", "area_center_points_xld", "moments_points_xld", "get_descriptor_model_points"],
    frequency: 14,
    rank: 31
  },
  {
    word: "hom",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["hom_mat3d_identity", "hom_mat3d_translate", "hom_mat3d_rotate", "hom_mat3d_scale", "hom_mat3d_compose"],
    frequency: 14,
    rank: 32
  },
  {
    word: "pose",
    phonetic: "/poʊz/",
    meaning: "位姿",
    halconMeaning: "物体在三维空间中的位置和姿态",
    operators: ["pose_to_hom_mat3d", "hom_mat3d_to_pose", "create_pose", "read_pose", "write_pose"],
    frequency: 14,
    rank: 33
  },
  {
    word: "window",
    phonetic: "/ˈwɪndoʊ/",
    meaning: "窗口",
    halconMeaning: "Halcon图形显示窗口",
    operators: ["dev_open_window", "dev_close_window", "dev_clear_window", "dev_get_window", "open_window"],
    frequency: 13,
    rank: 34
  },
  {
    word: "surface",
    phonetic: "/ˈsɜːrfɪs/",
    meaning: "曲面/表面",
    halconMeaning: "物体的三维表面模型",
    operators: ["gen_image_surface_first_order", "gen_image_surface_second_order", "surface_normals_object_model_3d", "create_surface_model", "find_surface_model"],
    frequency: 13,
    rank: 35
  },
  {
    word: "inspection",
    phonetic: "/ɪnˈspekʃn/",
    meaning: "检查",
    halconMeaning: "检测产品缺陷或偏差",
    operators: ["create_texture_inspection_model", "train_texture_inspection_model", "apply_texture_inspection_model", "get_texture_inspection_model_params", "set_texture_inspection_model_param"],
    frequency: 13,
    rank: 36
  },
  {
    word: "threshold",
    phonetic: "/ˈθreʃhoʊld/",
    meaning: "阈值",
    halconMeaning: "图像分割的基本方法，根据灰度值范围提取区域",
    operators: ["threshold", "binary_threshold", "auto_threshold", "dyn_threshold", "fast_threshold"],
    frequency: 12,
    rank: 37
  },
  {
    word: "match",
    phonetic: "/mætʃ/",
    meaning: "匹配",
    halconMeaning: "在图像中定位模板的过程",
    operators: ["best_match", "best_match_rot", "best_match_mg", "best_match_rot_mg", "best_match_pre_mg"],
    frequency: 12,
    rank: 38
  },
  {
    word: "train",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["train_model_components", "train_variation_model", "train_dl_model", "create_dl_train_param", "train_class_mlp"],
    frequency: 12,
    rank: 39
  },
  {
    word: "camera",
    phonetic: "/ˈkæmərə/",
    meaning: "相机",
    halconMeaning: "图像采集设备",
    operators: ["camera_calibration", "create_camera_setup", "create_camera_setup_cam", "set_camera_setup_cam_param", "get_camera_setup_cam_param"],
    frequency: 12,
    rank: 40
  },
  {
    word: "apply",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["apply_dl_model", "apply_dl_classifier", "apply_dl_classifier_batchwise", "apply_dl_anomaly_detection", "apply_dl_ocr"],
    frequency: 12,
    rank: 41
  },
  {
    word: "close",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_close_window", "dev_close_inspect_ctrl", "dev_close_tool", "close_file", "close_socket"],
    frequency: 11,
    rank: 42
  },
  {
    word: "line",
    phonetic: "/laɪn/",
    meaning: "直线",
    halconMeaning: "直线段或线状结构",
    operators: ["dev_set_line_width", "fnew_line", "gen_region_line", "fit_line_contour_xld", "intersection_line_circle"],
    frequency: 11,
    rank: 43
  },
  {
    word: "component",
    phonetic: "/kəmˈpoʊnənt/",
    meaning: "组件",
    halconMeaning: "匹配模型中的子部件",
    operators: ["create_component_model", "find_component_model", "get_component_model_params", "set_component_model_param", "get_component_model_tree"],
    frequency: 11,
    rank: 44
  },
  {
    word: "bar",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_bar_code_model", "find_bar_code", "get_bar_code_object", "get_bar_code_result", "get_bar_code_param"],
    frequency: 11,
    rank: 45
  },
  {
    word: "rectangle",
    phonetic: "/ˈrektæŋɡl/",
    meaning: "矩形",
    halconMeaning: "矩形结构元素或矩形区域",
    operators: ["crop_rectangle1", "gen_rectangle1", "gen_rectangle2", "dilation_rectangle1", "erosion_rectangle1"],
    frequency: 10,
    rank: 46
  },
  {
    word: "circle",
    phonetic: "/ˈsɜːrkl/",
    meaning: "圆形",
    halconMeaning: "圆形结构元素或圆形区域",
    operators: ["gen_circle", "dilation_circle", "erosion_circle", "opening_circle", "closing_circle"],
    frequency: 10,
    rank: 47
  },
  {
    word: "trainf",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["trainf_ocr_class_mlp", "trainf_ocr_class_svm", "trainf_ocr_class_gmm", "trainf_ocr_class_knn", "append_ocr_trainf"],
    frequency: 10,
    rank: 48
  },
  {
    word: "polygon",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["read_polygon_xld", "write_polygon_xld", "gen_region_polygon", "gen_region_polygon_filled", "gen_region_polygon_xld"],
    frequency: 9,
    rank: 49
  },
  {
    word: "variation",
    phonetic: "/ˌveriˈeɪʃn/",
    meaning: "变化",
    halconMeaning: "与参考模式的偏差",
    operators: ["create_variation_model", "train_variation_model", "prepare_variation_model", "prepare_direct_variation_model", "compare_variation_model"],
    frequency: 9,
    rank: 50
  },
  {
    word: "fuzzy",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["set_metrology_object_fuzzy_param", "get_metrology_object_fuzzy_param", "reset_metrology_object_fuzzy_param", "fuzzy_measure_pairs", "fuzzy_measure_pos"],
    frequency: 9,
    rank: 51
  },
  {
    word: "open",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_open_window", "dev_open_file_dialog", "dev_open_tool", "open_file", "open_socket_accept"],
    frequency: 8,
    rank: 52
  },
  {
    word: "gauss",
    phonetic: "/ɡaʊs/",
    meaning: "高斯",
    halconMeaning: "经典的平滑滤波算法",
    operators: ["gauss_filter", "laplace_of_gauss", "derivate_gauss", "diff_of_gauss", "lines_gauss"],
    frequency: 8,
    rank: 53
  },
  {
    word: "erosion",
    phonetic: "/ɪˈroʊʒn/",
    meaning: "腐蚀",
    halconMeaning: "缩小区域的形态学操作",
    operators: ["gray_erosion_shape", "gray_erosion_rect", "erosion_circle", "erosion_rectangle1", "erosion_golay"],
    frequency: 8,
    rank: 54
  },
  {
    word: "dilation",
    phonetic: "/daɪˈleɪʃn/",
    meaning: "膨胀",
    halconMeaning: "扩大区域的形态学操作",
    operators: ["gray_dilation_shape", "gray_dilation_rect", "dilation_circle", "dilation_rectangle1", "dilation_golay"],
    frequency: 8,
    rank: 55
  },
  {
    word: "texture",
    phonetic: "/ˈtekstʃər/",
    meaning: "纹理",
    halconMeaning: "图像中的重复结构模式",
    operators: ["texture_laws", "create_texture_inspection_model", "train_texture_inspection_model", "apply_texture_inspection_model", "get_texture_inspection_model_params"],
    frequency: 8,
    rank: 56
  },
  {
    word: "mat3d",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["hom_mat3d_identity", "hom_mat3d_translate", "hom_mat3d_rotate", "hom_mat3d_scale", "hom_mat3d_compose"],
    frequency: 8,
    rank: 57
  },
  {
    word: "classifier",
    phonetic: "/ˈklæsɪfaɪər/",
    meaning: "分类器",
    halconMeaning: "执行分类任务的算法模型",
    operators: ["read_dl_classifier", "write_dl_classifier", "set_dl_classifier_param", "get_dl_classifier_param", "apply_dl_classifier"],
    frequency: 8,
    rank: 58
  },
  {
    word: "opening",
    phonetic: "/ˈoʊpnɪŋ/",
    meaning: "开运算",
    halconMeaning: "先腐蚀后膨胀，去除小结构",
    operators: ["gray_opening_shape", "gray_opening_rect", "opening_circle", "opening_rectangle1", "opening_golay"],
    frequency: 7,
    rank: 59
  },
  {
    word: "closing",
    phonetic: "/ˈkloʊzɪŋ/",
    meaning: "闭运算",
    halconMeaning: "先膨胀后腐蚀，填充小孔洞",
    operators: ["gray_closing_shape", "gray_closing_rect", "closing_circle", "closing_rectangle1", "closing_golay"],
    frequency: 7,
    rank: 60
  },
  {
    word: "compose",
    phonetic: "",
    meaning: "组合",
    halconMeaning: "将多个变换合并为一个",
    operators: ["compose2", "compose3", "compose4", "dual_quaternion_compose", "hom_mat3d_compose"],
    frequency: 7,
    rank: 61
  },
  {
    word: "crop",
    phonetic: "/krɒp/",
    meaning: "裁剪",
    halconMeaning: "提取图像或区域的一部分",
    operators: ["crop_domain", "crop_domain_rel", "crop_part", "crop_rectangle1", "crop_contours_xld"],
    frequency: 7,
    rank: 62
  },
  {
    word: "affine",
    phonetic: "/əˈfaɪn/",
    meaning: "仿射",
    halconMeaning: "保持平行关系的几何变换",
    operators: ["affine_trans_image", "affine_trans_image_size", "affine_trans_object_model_3d", "affine_trans_contour_xld", "affine_trans_region"],
    frequency: 7,
    rank: 63
  },
  {
    word: "union",
    phonetic: "/ˈjuːniən/",
    meaning: "合并",
    halconMeaning: "将多个区域合并为一个",
    operators: ["union1", "union2", "union_contours_xld", "union_collinear_contours_xld", "union_cocircular_contours_xld"],
    frequency: 7,
    rank: 64
  },
  {
    word: "plane",
    phonetic: "",
    meaning: "平面",
    halconMeaning: "二维平面",
    operators: ["moments_gray_plane", "gen_plane_object_model_3d", "intersection_plane_object_model_3d", "gen_image_to_world_plane_map", "contour_to_world_plane_xld"],
    frequency: 7,
    rank: 65
  },
  {
    word: "calibration",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["camera_calibration", "binocular_calibration", "camera_calibration_calibrate_3d", "camera_calibration_calibrate", "self_calibration"],
    frequency: 7,
    rank: 66
  },
  {
    word: "sheet",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_sheet_of_light_model", "set_sheet_of_light_param", "get_sheet_of_light_param", "get_sheet_of_light_result", "measure_profile_sheet_of_light"],
    frequency: 7,
    rank: 67
  },
  {
    word: "light",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_sheet_of_light_model", "set_sheet_of_light_param", "get_sheet_of_light_param", "get_sheet_of_light_result", "measure_profile_sheet_of_light"],
    frequency: 7,
    rank: 68
  },
  {
    word: "dataset",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["read_dl_dataset", "write_dl_dataset", "split_dl_dataset", "create_dl_dataset", "clear_dl_dataset"],
    frequency: 7,
    rank: 69
  },
  {
    word: "setup",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_camera_setup", "create_camera_setup_cam", "set_camera_setup_cam_param", "get_camera_setup_cam_param", "set_camera_setup_param"],
    frequency: 7,
    rank: 70
  },
  {
    word: "file",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_open_file_dialog", "open_file", "close_file", "file_exists", "delete_file"],
    frequency: 6,
    rank: 71
  },
  {
    word: "mean",
    phonetic: "/miːn/",
    meaning: "均值",
    halconMeaning: "平均值滤波，邻域像素均值",
    operators: ["mean_image", "mean_n", "mean_sp", "regiongrowing_mean", "tuple_mean"],
    frequency: 6,
    rank: 72
  },
  {
    word: "filter",
    phonetic: "/ˈfɪltər/",
    meaning: "滤波",
    halconMeaning: "对图像进行卷积滤波处理",
    operators: ["gauss_filter", "binomial_filter", "gen_derivative_filter", "gen_gauss_filter", "gen_mean_filter"],
    frequency: 6,
    rank: 73
  },
  {
    word: "rect",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["median_rect", "gray_opening_rect", "gray_closing_rect", "gray_erosion_rect", "gray_dilation_rect"],
    frequency: 6,
    rank: 74
  },
  {
    word: "lines",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["lines_gauss", "lines_facet", "lines_color", "split_skeleton_lines", "partition_lines"],
    frequency: 6,
    rank: 75
  },
  {
    word: "noise",
    phonetic: "/nɔɪz/",
    meaning: "噪声",
    halconMeaning: "图像中的随机干扰信号",
    operators: ["add_noise_distribution", "remove_noise_region", "estimate_noise", "add_noise_white", "add_noise_white_contour_xld"],
    frequency: 6,
    rank: 76
  },
  {
    word: "skeleton",
    phonetic: "/ˈskelɪtn/",
    meaning: "骨架",
    halconMeaning: "区域的中心线表示",
    operators: ["gray_skeleton", "skeleton", "junctions_skeleton", "split_skeleton_region", "split_skeleton_lines"],
    frequency: 6,
    rank: 77
  },
  {
    word: "from",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["trans_from_rgb", "select_grayvalues_from_channels", "gen_object_model_3d_from_points", "depth_from_focus", "depth_from_stereo"],
    frequency: 6,
    rank: 78
  },
  {
    word: "change",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["change_domain", "change_radial_distortion_cam_par", "change_radial_distortion_image", "change_radial_distortion_contours_xld", "change_radial_distortion_points"],
    frequency: 6,
    rank: 79
  },
  {
    word: "polar",
    phonetic: "/ˈpoʊlər/",
    meaning: "极坐标",
    halconMeaning: "使用角度和半径的坐标系统",
    operators: ["polar_trans_image", "polar_trans_image_ext", "polar_trans_image_inv", "polar_trans_contour_xld", "polar_trans_region"],
    frequency: 6,
    rank: 80
  },
  {
    word: "intersection",
    phonetic: "/ˌɪntərˈsekʃn/",
    meaning: "交集",
    halconMeaning: "两个区域的公共部分",
    operators: ["intersection", "intersection_line_circle", "intersection_circles", "intersection_segment_line", "intersection_segments"],
    frequency: 6,
    rank: 81
  },
  {
    word: "point",
    phonetic: "/pɔɪnt/",
    meaning: "点",
    halconMeaning: "像素坐标点",
    operators: ["select_region_point", "shape_histo_point", "select_xld_point", "disparity_to_point_3d", "affine_trans_point_2d"],
    frequency: 6,
    rank: 82
  },
  {
    word: "split",
    phonetic: "/splɪt/",
    meaning: "拆分",
    halconMeaning: "将整体分解成部分",
    operators: ["split_skeleton_region", "split_skeleton_lines", "split_contours_xld", "split_dl_dataset", "tuple_split"],
    frequency: 6,
    rank: 83
  },
  {
    word: "best",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["best_match", "best_match_rot", "best_match_mg", "best_match_rot_mg", "best_match_pre_mg"],
    frequency: 6,
    rank: 84
  },
  {
    word: "sample",
    phonetic: "/ˈsæmpl/",
    meaning: "样本",
    halconMeaning: "用于训练或评估的数据实例",
    operators: ["sample_object_model_3d", "add_sample_class_mlp", "add_sample_class_svm", "add_sample_class_gmm", "add_sample_class_knn"],
    frequency: 6,
    rank: 85
  },
  {
    word: "quat",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["quat_to_pose", "pose_to_quat", "quat_compose", "quat_interpolate", "quat_normalize"],
    frequency: 6,
    rank: 86
  },
  {
    word: "calibrate",
    phonetic: "/ˈkælɪbreɪt/",
    meaning: "标定",
    halconMeaning: "确定相机的内外参数",
    operators: ["calibrate_cameras", "calibrate_hand_eye", "camera_calibration_calibrate_3d", "camera_calibration_calibrate", "calibrate_sheet_of_light"],
    frequency: 6,
    rank: 87
  },
  {
    word: "radial",
    phonetic: "/ˈreɪdiəl/",
    meaning: "径向",
    halconMeaning: "沿半径方向的畸变",
    operators: ["gen_radial_distortion_map", "change_radial_distortion_cam_par", "change_radial_distortion_image", "change_radial_distortion_contours_xld", "change_radial_distortion_points"],
    frequency: 6,
    rank: 88
  },
  {
    word: "distortion",
    phonetic: "/dɪˈstɔːrʃn/",
    meaning: "畸变",
    halconMeaning: "镜头引起图像几何失真",
    operators: ["gen_radial_distortion_map", "change_radial_distortion_cam_par", "change_radial_distortion_image", "change_radial_distortion_contours_xld", "change_radial_distortion_points"],
    frequency: 6,
    rank: 89
  },
  {
    word: "query",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["query_data_code_2d_params", "query_all_colors", "query_font", "query_available_dl_devices", "query_bar_code_params"],
    frequency: 6,
    rank: 90
  },
  {
    word: "bead",
    phonetic: "",
    meaning: "胶路",
    halconMeaning: "粘合/密封胶条的视觉检测",
    operators: ["create_bead_inspection_model", "train_bead_inspection_model", "apply_bead_inspection_model", "get_bead_inspection_model_params", "set_bead_inspection_model_param"],
    frequency: 6,
    rank: 91
  },
  {
    word: "mat2d",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["hom_mat2d_identity", "hom_mat2d_translate", "hom_mat2d_rotate", "hom_mat2d_scale", "hom_mat2d_compose"],
    frequency: 6,
    rank: 92
  },
  {
    word: "color",
    phonetic: "",
    meaning: "颜色",
    halconMeaning: "图像的三通道色彩信息",
    operators: ["dev_set_color", "edges_color", "lines_color", "linear_trans_color", "edge_color"],
    frequency: 5,
    rank: 93
  },
  {
    word: "string",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["fwrite_string", "fread_string", "read_string", "write_string", "tuple_is_string"],
    frequency: 5,
    rank: 94
  },
  {
    word: "median",
    phonetic: "/ˈmiːdiən/",
    meaning: "中值",
    halconMeaning: "中值滤波，去除椒盐噪声",
    operators: ["median_image", "median_separate", "median_weighted", "median_rect", "tuple_median"],
    frequency: 5,
    rank: 95
  },
  {
    word: "edges",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["edges_image", "edges_sub_pix", "edges_color", "close_edges", "close_edges_length"],
    frequency: 5,
    rank: 96
  },
  {
    word: "scale",
    phonetic: "/skeɪl/",
    meaning: "缩放",
    halconMeaning: "改变图像或区域的尺寸",
    operators: ["scale_image", "scale_image_max", "hom_mat3d_scale", "hom_mat2d_scale", "optical_flow_scale"],
    frequency: 5,
    rank: 97
  },
  {
    word: "domain",
    phonetic: "/doʊˈmeɪn/",
    meaning: "定义域",
    halconMeaning: "图像中有效的像素范围",
    operators: ["crop_domain", "crop_domain_rel", "change_domain", "reduce_domain", "full_domain"],
    frequency: 5,
    rank: 98
  },
  {
    word: "area",
    phonetic: "/ˈeriə/",
    meaning: "面积",
    halconMeaning: "区域的像素总数",
    operators: ["area_center", "area_center_gray", "area_center_xld", "area_center_points_xld", "area_object_model_3d"],
    frequency: 5,
    rank: 99
  },
  {
    word: "2nd",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["moments_region_2nd", "moments_region_2nd_invar", "moments_region_2nd_rel_invar"],
    frequency: 5,
    rank: 100
  },
  {
    word: "sort",
    phonetic: "/sɔːrt/",
    meaning: "排序",
    halconMeaning: "按指定顺序排列",
    operators: ["sort_region", "sort_contours_xld", "sort_characters", "tuple_sort", "tuple_sort_index"],
    frequency: 5,
    rank: 101
  },
  {
    word: "orientation",
    phonetic: "/ˌɔːriənˈteɪʃn/",
    meaning: "方向",
    halconMeaning: "区域的主轴角度",
    operators: ["orientation_region", "orientation_xld", "line_orientation", "text_line_orientation", "edge_orientation"],
    frequency: 5,
    rank: 102
  },
  {
    word: "fit",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["fit_line_contour_xld", "fit_circle_contour_xld", "fit_ellipse_contour_xld", "fit_rectangle2_contour_xld", "fit_primitives_object_model_3d"],
    frequency: 5,
    rank: 103
  },
  {
    word: "local",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_local_deformable_model", "create_local_deformable_model_xld", "find_local_deformable_model", "get_local_deformable_model_params", "set_local_deformable_model_param"],
    frequency: 5,
    rank: 104
  },
  {
    word: "binocular",
    phonetic: "/baɪˈnɒkjʊlər/",
    meaning: "双目",
    halconMeaning: "使用两个相机进行立体视觉",
    operators: ["binocular_calibration", "binocular_disparity", "binocular_distance", "gen_binocular_proj_rectification", "gen_binocular_rectification_map"],
    frequency: 5,
    rank: 105
  },
  {
    word: "matrix",
    phonetic: "/ˈmeɪtrɪks/",
    meaning: "矩阵",
    halconMeaning: "数学矩阵，用于变换和计算",
    operators: ["essential_to_fundamental_matrix", "cooc_feature_matrix", "gen_cooc_matrix", "reconstruct_3d_from_fundamental_matrix", "rel_pose_to_fundamental_matrix"],
    frequency: 5,
    rank: 106
  },
  {
    word: "map",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_binocular_rectification_map", "map_image", "gen_image_to_world_plane_map", "gen_radial_distortion_map", "map_pose_to_monocular_data"],
    frequency: 5,
    rank: 107
  },
  {
    word: "multi",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["do_ocr_multi_class_mlp", "do_ocr_multi_class_svm", "do_ocr_multi_class_gmm", "do_ocr_multi_class_knn", "bundle_adjust_mosaics_multi"],
    frequency: 5,
    rank: 108
  },
  {
    word: "classify",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["classify_class_mlp", "classify_class_svm", "classify_class_gmm", "classify_class_knn", "classify_class_lut"],
    frequency: 5,
    rank: 109
  },
  {
    word: "evaluate",
    phonetic: "",
    meaning: "评估",
    halconMeaning: "测试模型的性能指标",
    operators: ["evaluate_class_mlp", "evaluate_class_svm", "evaluate_class_gmm", "evaluate_class_knn", "evaluate_class_lut"],
    frequency: 5,
    rank: 110
  },
  {
    word: "type",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_image_type", "get_window_type", "set_window_type", "convert_pose_type"],
    frequency: 4,
    rank: 111
  },
  {
    word: "copy",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["copy_file", "copy_obj", "copy_object_model_3d", "copy_metrology_model"],
    frequency: 4,
    rank: 112
  },
  {
    word: "serialized",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["read_serialized_item", "write_serialized_item", "send_serialized_item", "receive_serialized_item"],
    frequency: 4,
    rank: 113
  },
  {
    word: "item",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["read_serialized_item", "write_serialized_item", "send_serialized_item", "receive_serialized_item"],
    frequency: 4,
    rank: 114
  },
  {
    word: "projective",
    phonetic: "/prəˈdʒektɪv/",
    meaning: "投影",
    halconMeaning: "透视投影变换",
    operators: ["projective_trans_image", "projective_trans_region", "projective_trans_object_model_3d", "projective_trans_contour_xld"],
    frequency: 4,
    rank: 115
  },
  {
    word: "ellipse",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_ellipse", "fit_ellipse_contour_xld", "dist_ellipse_contour_xld", "add_metrology_object_ellipse_measure"],
    frequency: 4,
    rank: 116
  },
  {
    word: "clip",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["clip_region", "clip_region_rel", "clip_contours_xld", "clip_object_model_3d"],
    frequency: 4,
    rank: 117
  },
  {
    word: "golay",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dilation_golay", "erosion_golay", "opening_golay", "closing_golay"],
    frequency: 4,
    rank: 118
  },
  {
    word: "minkowski",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["minkowski_add1", "minkowski_add2", "minkowski_sub1", "minkowski_sub2"],
    frequency: 4,
    rank: 119
  },
  {
    word: "center",
    phonetic: "/ˈsentər/",
    meaning: "中心",
    halconMeaning: "区域的重心坐标",
    operators: ["area_center", "area_center_gray", "area_center_xld", "area_center_points_xld"],
    frequency: 4,
    rank: 120
  },
  {
    word: "invar",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["moments_region_2nd_invar", "moments_region_2nd_rel_invar"],
    frequency: 4,
    rank: 121
  },
  {
    word: "smallest",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["smallest_rectangle1", "smallest_rectangle2", "smallest_circle", "smallest_bounding_box_object_model_3d"],
    frequency: 4,
    rank: 122
  },
  {
    word: "segment",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["segment_contours_xld", "intersection_segment_line", "segment_object_model_3d", "segment_characters"],
    frequency: 4,
    rank: 123
  },
  {
    word: "angle",
    phonetic: "/ˈæŋɡl/",
    meaning: "角度",
    halconMeaning: "两条直线间的旋转量",
    operators: ["get_contour_angle_xld", "angle_ll", "angle_lx", "vector_angle_to_rigid"],
    frequency: 4,
    rank: 124
  },
  {
    word: "scaled",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_scaled_shape_model", "create_scaled_shape_model_xld", "find_scaled_shape_model", "find_scaled_shape_models"],
    frequency: 4,
    rank: 125
  },
  {
    word: "aniso",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_aniso_shape_model", "create_aniso_shape_model_xld", "find_aniso_shape_model", "find_aniso_shape_models"],
    frequency: 4,
    rank: 126
  },
  {
    word: "rot",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_template_rot", "best_match_rot", "best_match_rot_mg", "best_match_rot_pre_mg"],
    frequency: 4,
    rank: 127
  },
  {
    word: "result",
    phonetic: "/rɪˈzʌlt/",
    meaning: "结果",
    halconMeaning: "算法输出的数据",
    operators: ["get_sheet_of_light_result", "get_bar_code_result", "get_metrology_object_result", "get_metrology_object_result_contour"],
    frequency: 4,
    rank: 128
  },
  {
    word: "single",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["do_ocr_single_class_mlp", "do_ocr_single_class_svm", "do_ocr_single_class_gmm", "do_ocr_single_class_knn"],
    frequency: 4,
    rank: 129
  },
  {
    word: "equal",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["tuple_equal", "tuple_greater_equal", "tuple_less_equal", "tuple_not_equal"],
    frequency: 4,
    rank: 130
  },
  {
    word: "phase",
    phonetic: "/feɪz/",
    meaning: "相位",
    halconMeaning: "频域中的角度信息",
    operators: ["phase_deg", "phase_rad", "unwrap_phase", "unwrap2_phase"],
    frequency: 4,
    rank: 131
  },
  {
    word: "size",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_image_size", "zoom_image_size", "affine_trans_image_size"],
    frequency: 3,
    rank: 132
  },
  {
    word: "dir",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["make_dir", "remove_dir", "sobel_dir"],
    frequency: 3,
    rank: 133
  },
  {
    word: "remove",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["remove_dir", "remove_noise_region", "tuple_remove"],
    frequency: 3,
    rank: 134
  },
  {
    word: "serialize",
    phonetic: "/ˈsɪəriəlaɪz/",
    meaning: "序列化",
    halconMeaning: "将对象转换为可存储的格式",
    operators: ["serialize_region", "serialize_xld", "serialize_image"],
    frequency: 3,
    rank: 135
  },
  {
    word: "deserialize",
    phonetic: "",
    meaning: "反序列化",
    halconMeaning: "从存储格式恢复对象",
    operators: ["deserialize_region", "deserialize_xld", "deserialize_image"],
    frequency: 3,
    rank: 136
  },
  {
    word: "socket",
    phonetic: "",
    meaning: "套接字",
    halconMeaning: "网络通信的端点",
    operators: ["open_socket_accept", "open_socket_connect", "close_socket"],
    frequency: 3,
    rank: 137
  },
  {
    word: "fast",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["fast_threshold", "fast_match", "fast_match_mg"],
    frequency: 3,
    rank: 138
  },
  {
    word: "smooth",
    phonetic: "/smuːð/",
    meaning: "平滑",
    halconMeaning: "减少噪声或锯齿效应",
    operators: ["smooth_image", "smooth_contours_xld", "smooth_object_model_3d"],
    frequency: 3,
    rank: 139
  },
  {
    word: "bandpass",
    phonetic: "",
    meaning: "带通",
    halconMeaning: "保留特定频率范围的滤波",
    operators: ["bandpass_image", "gen_bandpass", "gen_sin_bandpass"],
    frequency: 3,
    rank: 140
  },
  {
    word: "diff",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["diff_of_gauss", "abs_diff_image", "coherence_enhancing_diff"],
    frequency: 3,
    rank: 141
  },
  {
    word: "invert",
    phonetic: "",
    meaning: "求逆",
    halconMeaning: "计算变换的反向操作",
    operators: ["invert_image", "hom_mat3d_invert", "hom_mat2d_invert"],
    frequency: 3,
    rank: 142
  },
  {
    word: "histo",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["equ_histo_image", "shape_histo_point", "shape_histo_all"],
    frequency: 3,
    rank: 143
  },
  {
    word: "paint",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["paint_region", "paint_gray", "paint_xld"],
    frequency: 3,
    rank: 144
  },
  {
    word: "decompose",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["decompose2", "decompose3", "decompose4"],
    frequency: 3,
    rank: 145
  },
  {
    word: "channels",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["channels_to_image", "image_to_channels", "select_grayvalues_from_channels"],
    frequency: 3,
    rank: 146
  },
  {
    word: "reduce",
    phonetic: "",
    meaning: "缩减",
    halconMeaning: "减小范围或尺寸",
    operators: ["reduce_domain", "reduce_object_model_3d_by_view", "reduce_class_svm"],
    frequency: 3,
    rank: 147
  },
  {
    word: "rotate",
    phonetic: "/ˈroʊteɪt/",
    meaning: "旋转",
    halconMeaning: "围绕某个点转动",
    operators: ["rotate_image", "hom_mat3d_rotate", "hom_mat2d_rotate"],
    frequency: 3,
    rank: 148
  },
  {
    word: "first",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_image_surface_first_order", "tuple_first_n", "tuple_str_first_n"],
    frequency: 3,
    rank: 149
  },
  {
    word: "length",
    phonetic: "/leŋθ/",
    meaning: "长度",
    halconMeaning: "轮廓或线段的延伸距离",
    operators: ["close_edges_length", "length_xld", "tuple_length"],
    frequency: 3,
    rank: 150
  },
  {
    word: "expand",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["expand_region", "expand_gray", "expand_gray_ref"],
    frequency: 3,
    rank: 151
  },
  {
    word: "concat",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["concat_obj", "concat_ocr_trainf", "tuple_concat"],
    frequency: 3,
    rank: 152
  },
  {
    word: "regiongrowing",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["regiongrowing", "regiongrowing_mean", "regiongrowing_n"],
    frequency: 3,
    rank: 153
  },
  {
    word: "origin",
    phonetic: "",
    meaning: "原点",
    halconMeaning: "坐标系或模型的参考点",
    operators: ["get_shape_model_origin", "get_ncc_model_origin", "get_descriptor_model_origin"],
    frequency: 3,
    rank: 154
  },
  {
    word: "template",
    phonetic: "/ˈtempleɪt/",
    meaning: "模板",
    halconMeaning: "预定义的图像模式用于匹配",
    operators: ["create_template", "create_template_rot", "adapt_template"],
    frequency: 3,
    rank: 155
  },
  {
    word: "prepare",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["prepare_variation_model", "prepare_direct_variation_model", "prepare_object_model_3d"],
    frequency: 3,
    rank: 156
  },
  {
    word: "box",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_box_object_model_3d", "smallest_bounding_box_object_model_3d", "crop_box_object_model_3d"],
    frequency: 3,
    rank: 157
  },
  {
    word: "translate",
    phonetic: "/trænsˈleɪt/",
    meaning: "平移",
    halconMeaning: "沿某个方向移动",
    operators: ["hom_mat3d_translate", "translate_measure", "hom_mat2d_translate"],
    frequency: 3,
    rank: 158
  },
  {
    word: "observ",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["set_calib_data_observ_points", "get_calib_data_observ_points", "get_calib_data_observ_contours"],
    frequency: 3,
    rank: 159
  },
  {
    word: "disparity",
    phonetic: "/dɪˈspærəti/",
    meaning: "视差",
    halconMeaning: "同一物点在两幅图像中的位置差",
    operators: ["binocular_disparity", "disparity_to_distance", "disparity_to_point_3d"],
    frequency: 3,
    rank: 160
  },
  {
    word: "fundamental",
    phonetic: "/ˌfʌndəˈmentl/",
    meaning: "基本",
    halconMeaning: "对极几何中的基本矩阵",
    operators: ["essential_to_fundamental_matrix", "reconstruct_3d_from_fundamental_matrix", "rel_pose_to_fundamental_matrix"],
    frequency: 3,
    rank: 161
  },
  {
    word: "proj",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_binocular_proj_rectification", "proj_match_points_ransac", "proj_match_points_ransac_guided"],
    frequency: 3,
    rank: 162
  },
  {
    word: "world",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_image_to_world_plane_map", "contour_to_world_plane_xld", "image_points_to_world_plane"],
    frequency: 3,
    rank: 163
  },
  {
    word: "layer",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_dl_layer_params", "set_dl_layer_param", "create_dl_layer"],
    frequency: 3,
    rank: 164
  },
  {
    word: "images",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["preprocess_dl_model_images", "augment_dl_model_images", "preprocess_dl_classifier_images"],
    frequency: 3,
    rank: 165
  },
  {
    word: "word",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["do_ocr_word_mlp", "do_ocr_word_svm", "do_ocr_word_knn"],
    frequency: 3,
    rank: 166
  },
  {
    word: "text",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["text_line_orientation", "text_line_slant", "find_text"],
    frequency: 3,
    rank: 167
  },
  {
    word: "characters",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["select_characters", "sort_characters", "segment_characters"],
    frequency: 3,
    rank: 168
  },
  {
    word: "generic",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["add_metrology_object_generic", "fft_generic", "rft_generic"],
    frequency: 3,
    rank: 169
  },
  {
    word: "hamming",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["hamming_distance", "hamming_distance_norm", "hamming_change_region"],
    frequency: 3,
    rank: 170
  },
  {
    word: "cooc",
    phonetic: "",
    meaning: "共生",
    halconMeaning: "像素灰度的共现关系",
    operators: ["cooc_feature_image", "cooc_feature_matrix", "gen_cooc_matrix"],
    frequency: 3,
    rank: 171
  },
  {
    word: "self",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["self_calibration", "stationary_camera_self_calibration", "radial_distortion_self_calibration"],
    frequency: 3,
    rank: 172
  },
  {
    word: "edge",
    phonetic: "/edʒ/",
    meaning: "边缘",
    halconMeaning: "图像中灰度剧烈变化的地方",
    operators: ["edge_sub_pix", "edge_color", "edge_orientation"],
    frequency: 3,
    rank: 173
  },
  {
    word: "part",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_set_part", "crop_part"],
    frequency: 2,
    rank: 174
  },
  {
    word: "update",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_update_off", "dev_update_on"],
    frequency: 2,
    rank: 175
  },
  {
    word: "inspect",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_close_inspect_ctrl", "inspect_shape_model"],
    frequency: 2,
    rank: 176
  },
  {
    word: "tool",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dev_open_tool", "dev_close_tool"],
    frequency: 2,
    rank: 177
  },
  {
    word: "time",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_image_time", "get_system_time"],
    frequency: 2,
    rank: 178
  },
  {
    word: "list",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["list_files", "list_image_files"],
    frequency: 2,
    rank: 179
  },
  {
    word: "files",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["list_files", "list_image_files"],
    frequency: 2,
    rank: 180
  },
  {
    word: "send",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["send_serialized_item", "send_data"],
    frequency: 2,
    rank: 181
  },
  {
    word: "receive",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["receive_serialized_item", "receive_data"],
    frequency: 2,
    rank: 182
  },
  {
    word: "connect",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["open_socket_connect", "connect_and_holes"],
    frequency: 2,
    rank: 183
  },
  {
    word: "dump",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dump_window", "dump_window_image"],
    frequency: 2,
    rank: 184
  },
  {
    word: "textwindow",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["open_textwindow", "close_textwindow"],
    frequency: 2,
    rank: 185
  },
  {
    word: "dual",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["dual_threshold", "dual_quaternion_compose"],
    frequency: 2,
    rank: 186
  },
  {
    word: "sp",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["mean_sp", "eliminate_sp"],
    frequency: 2,
    rank: 187
  },
  {
    word: "eliminate",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["eliminate_min_max", "eliminate_sp"],
    frequency: 2,
    rank: 188
  },
  {
    word: "sobel",
    phonetic: "/ˈsoʊbəl/",
    meaning: "Sobel",
    halconMeaning: "经典的一阶边缘检测算子",
    operators: ["sobel_amp", "sobel_dir"],
    frequency: 2,
    rank: 189
  },
  {
    word: "amp",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["sobel_amp", "prewitt_amp"],
    frequency: 2,
    rank: 190
  },
  {
    word: "laplace",
    phonetic: "",
    meaning: "拉普拉斯",
    halconMeaning: "二阶导数边缘检测算子",
    operators: ["laplace", "laplace_of_gauss"],
    frequency: 2,
    rank: 191
  },
  {
    word: "highpass",
    phonetic: "",
    meaning: "高通",
    halconMeaning: "保留高频分量的滤波",
    operators: ["highpass_image", "gen_highpass"],
    frequency: 2,
    rank: 192
  },
  {
    word: "pix",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["edges_sub_pix", "edge_sub_pix"],
    frequency: 2,
    rank: 193
  },
  {
    word: "mult",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["mult_image", "tuple_mult"],
    frequency: 2,
    rank: 194
  },
  {
    word: "distribution",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["add_noise_distribution", "gauss_distribution"],
    frequency: 2,
    rank: 195
  },
  {
    word: "range",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gray_range_rect", "tuple_select_range"],
    frequency: 2,
    rank: 196
  },
  {
    word: "proto",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_image_proto", "select_shape_proto"],
    frequency: 2,
    rank: 197
  },
  {
    word: "const",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_image_const", "tuple_gen_const"],
    frequency: 2,
    rank: 198
  },
  {
    word: "bin",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["region_to_bin", "bin_threshold"],
    frequency: 2,
    rank: 199
  },
  {
    word: "coherence",
    phonetic: "/koʊˈhɪrəns/",
    meaning: "相干性",
    halconMeaning: "图像结构的各向异性度量",
    operators: ["coherence_image", "coherence_enhancing_diff"],
    frequency: 2,
    rank: 200
  },
  {
    word: "stereo",
    phonetic: "/ˈsterioʊ/",
    meaning: "立体",
    halconMeaning: "双目或多目视觉",
    operators: ["photometric_stereo", "depth_from_stereo"],
    frequency: 2,
    rank: 201
  },
  {
    word: "deviation",
    phonetic: "/ˌdiːviˈeɪʃn/",
    meaning: "偏差",
    halconMeaning: "灰度值与均值的偏离程度",
    operators: ["deviation_image", "tuple_deviation"],
    frequency: 2,
    rank: 202
  },
  {
    word: "channel",
    phonetic: "/ˈtʃænl/",
    meaning: "通道",
    halconMeaning: "多光谱图像的一个波段",
    operators: ["access_channel", "append_channel"],
    frequency: 2,
    rank: 203
  },
  {
    word: "append",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["append_channel", "append_ocr_trainf"],
    frequency: 2,
    rank: 204
  },
  {
    word: "zoom",
    phonetic: "",
    meaning: "缩放",
    halconMeaning: "改变图像的显示比例",
    operators: ["zoom_image_factor", "zoom_image_size"],
    frequency: 2,
    rank: 205
  },
  {
    word: "order",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_image_surface_first_order", "gen_image_surface_second_order"],
    frequency: 2,
    rank: 206
  },
  {
    word: "empty",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_empty_region", "gen_empty_object_model_3d"],
    frequency: 2,
    rank: 207
  },
  {
    word: "random",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["gen_random_region", "gen_random_regions"],
    frequency: 2,
    rank: 208
  },
  {
    word: "connection",
    phonetic: "/kəˈnekʃn/",
    meaning: "连通",
    halconMeaning: "将区域分解为连通分量",
    operators: ["connection", "connection_object_model_3d"],
    frequency: 2,
    rank: 209
  },
  {
    word: "difference",
    phonetic: "/ˈdɪfrəns/",
    meaning: "差集",
    halconMeaning: "从一个区域减去另一个区域",
    operators: ["difference", "symm_difference"],
    frequency: 2,
    rank: 210
  },
  {
    word: "hit",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["hit_or_miss", "hit_or_miss_seq"],
    frequency: 2,
    rank: 211
  },
  {
    word: "miss",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["hit_or_miss", "hit_or_miss_seq"],
    frequency: 2,
    rank: 212
  },
  {
    word: "thickening",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["thickening", "thickening_seq"],
    frequency: 2,
    rank: 213
  },
  {
    word: "thinning",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["thinning", "thinning_seq"],
    frequency: 2,
    rank: 214
  },
  {
    word: "fill",
    phonetic: "/fɪl/",
    meaning: "填充",
    halconMeaning: "补全区域内部的空洞",
    operators: ["fill_up", "fill_up_shape"],
    frequency: 2,
    rank: 215
  },
  {
    word: "count",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["count_obj", "count_seconds"],
    frequency: 2,
    rank: 216
  },
  {
    word: "3rd",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["moments_region_3rd"],
    frequency: 2,
    rank: 217
  },
  {
    word: "central",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["moments_region_central"],
    frequency: 2,
    rank: 218
  },
  {
    word: "features",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["region_features", "runlength_features"],
    frequency: 2,
    rank: 219
  },
  {
    word: "compactness",
    phonetic: "/kəmˈpæktnəs/",
    meaning: "紧凑度",
    halconMeaning: "形状接近圆形的程度",
    operators: ["compactness", "compactness_xld"],
    frequency: 2,
    rank: 220
  },
  {
    word: "convexity",
    phonetic: "/kɒnˈveksɪti/",
    meaning: "凸性",
    halconMeaning: "区域接近凸形状的程度",
    operators: ["convexity", "convexity_xld"],
    frequency: 2,
    rank: 221
  },
  {
    word: "eccentricity",
    phonetic: "/ˌeksenˈtrɪsɪti/",
    meaning: "离心率",
    halconMeaning: "椭圆偏离圆的程度",
    operators: ["eccentricity", "eccentricity_xld"],
    frequency: 2,
    rank: 222
  },
  {
    word: "circularity",
    phonetic: "/sərkjʊˈlærɪti/",
    meaning: "圆度",
    halconMeaning: "区域接近正圆的度量",
    operators: ["circularity", "circularity_xld"],
    frequency: 2,
    rank: 223
  },
  {
    word: "diameter",
    phonetic: "/daɪˈæmɪtər/",
    meaning: "直径",
    halconMeaning: "区域的最大内切圆直径",
    operators: ["diameter_region", "diameter_xld"],
    frequency: 2,
    rank: 224
  },
  {
    word: "index",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_region_index", "tuple_sort_index"],
    frequency: 2,
    rank: 225
  },
  {
    word: "convex",
    phonetic: "",
    meaning: "凸包",
    halconMeaning: "包含区域所有点的最小凸集",
    operators: ["get_region_convex", "convex_hull_object_model_3d"],
    frequency: 2,
    rank: 226
  },
  {
    word: "thickness",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_region_thickness"],
    frequency: 2,
    rank: 227
  },
  {
    word: "label",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["label_to_region", "region_to_label"],
    frequency: 2,
    rank: 228
  },
  {
    word: "watersheds",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["watersheds", "watersheds_threshold"],
    frequency: 2,
    rank: 229
  },
  {
    word: "boundary",
    phonetic: "/ˈbaʊndri/",
    meaning: "边界",
    halconMeaning: "区域的外围像素",
    operators: ["boundary", "boundary_gauss"],
    frequency: 2,
    rank: 230
  },
  {
    word: "rectangle2",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["fit_rectangle2_contour_xld", "add_metrology_object_rectangle2_measure"],
    frequency: 2,
    rank: 231
  },
  {
    word: "planar",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["create_planar_uncalib_deformable_model", "create_planar_calib_deformable_model"],
    frequency: 2,
    rank: 232
  },
  {
    word: "exhausted",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["exhausted_match", "exhausted_match_mg"],
    frequency: 2,
    rank: 233
  },
  {
    word: "results",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_descriptor_model_results", "get_data_code_2d_results"],
    frequency: 2,
    rank: 234
  },
  {
    word: "compare",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["compare_variation_model", "compare_ext_variation_model"],
    frequency: 2,
    rank: 235
  },
  {
    word: "xyz",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["xyz_to_object_model_3d", "object_model_3d_to_xyz"],
    frequency: 2,
    rank: 236
  },
  {
    word: "refine",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["refine_object_model_3d", "refine_surface_model_pose"],
    frequency: 2,
    rank: 237
  },
  {
    word: "rigid",
    phonetic: "/ˈrɪdʒɪd/",
    meaning: "刚体",
    halconMeaning: "保持距离和角度的三维变换",
    operators: ["rigid_trans_object_model_3d", "vector_angle_to_rigid"],
    frequency: 2,
    rank: 238
  },
  {
    word: "identity",
    phonetic: "/aɪˈdentəti/",
    meaning: "单位",
    halconMeaning: "不改变的变换矩阵",
    operators: ["hom_mat3d_identity", "hom_mat2d_identity"],
    frequency: 2,
    rank: 239
  },
  {
    word: "cameras",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["calibrate_cameras"],
    frequency: 2,
    rank: 240
  },
  {
    word: "caltab",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["sim_caltab", "find_caltab"],
    frequency: 2,
    rank: 241
  },
  {
    word: "depth",
    phonetic: "/depθ/",
    meaning: "深度",
    halconMeaning: "物体到相机的距离信息",
    operators: ["depth_from_focus", "depth_from_stereo"],
    frequency: 2,
    rank: 242
  },
  {
    word: "rectification",
    phonetic: "/ˌrektɪfɪˈkeɪʃn/",
    meaning: "校正",
    halconMeaning: "使图像对极线对齐的变换",
    operators: ["gen_binocular_proj_rectification", "gen_binocular_rectification_map"],
    frequency: 2,
    rank: 243
  },
  {
    word: "preprocess",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["preprocess_dl_model_images", "preprocess_dl_classifier_images"],
    frequency: 2,
    rank: 244
  },
  {
    word: "detection",
    phonetic: "/dɪˈtekʃn/",
    meaning: "检测",
    halconMeaning: "在图像中发现目标物体",
    operators: ["apply_dl_anomaly_detection", "apply_dl_detection"],
    frequency: 2,
    rank: 245
  },
  {
    word: "segmentation",
    phonetic: "/ˌseɡmenˈteɪʃn/",
    meaning: "分割",
    halconMeaning: "将图像划分为不同区域",
    operators: ["apply_dl_instance_segmentation", "apply_dl_segmentation"],
    frequency: 2,
    rank: 246
  },
  {
    word: "samples",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["add_samples_image_class_mlp", "add_samples_region_class_mlp"],
    frequency: 2,
    rank: 247
  },
  {
    word: "measures",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_metrology_object_measures", "close_all_measures"],
    frequency: 2,
    rank: 248
  },
  {
    word: "reset",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["reset_metrology_object_fuzzy_param", "reset_fuzzy_measure"],
    frequency: 2,
    rank: 249
  },
  {
    word: "pairs",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["measure_pairs", "fuzzy_measure_pairs"],
    frequency: 2,
    rank: 250
  },
  {
    word: "pos",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["measure_pos", "fuzzy_measure_pos"],
    frequency: 2,
    rank: 251
  },
  {
    word: "norm",
    phonetic: "",
    meaning: "范数",
    halconMeaning: "向量或矩阵的大小度量",
    operators: ["set_fuzzy_measure_norm_pair", "hamming_distance_norm"],
    frequency: 2,
    rank: 252
  },
  {
    word: "white",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["add_noise_white", "add_noise_white_contour_xld"],
    frequency: 2,
    rank: 253
  },
  {
    word: "seconds",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["wait_seconds", "count_seconds"],
    frequency: 2,
    rank: 254
  },
  {
    word: "system",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["get_system_time", "set_system"],
    frequency: 2,
    rank: 255
  },
  {
    word: "atan",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["tuple_atan", "tuple_atan2"],
    frequency: 2,
    rank: 256
  },
  {
    word: "greater",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["tuple_greater", "tuple_greater_equal"],
    frequency: 2,
    rank: 257
  },
  {
    word: "real",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["tuple_is_real", "tuple_real"],
    frequency: 2,
    rank: 258
  },
  {
    word: "last",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["tuple_last_n", "tuple_str_last_n"],
    frequency: 2,
    rank: 259
  },
  {
    word: "less",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["tuple_less", "tuple_less_equal"],
    frequency: 2,
    rank: 260
  },
  {
    word: "elliptic",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["elliptic_axis", "elliptic_axis_gray"],
    frequency: 2,
    rank: 261
  },
  {
    word: "axis",
    phonetic: "/ˈæksɪs/",
    meaning: "轴",
    halconMeaning: "区域的等效椭圆主轴",
    operators: ["elliptic_axis", "elliptic_axis_gray"],
    frequency: 2,
    rank: 262
  },
  {
    word: "feature",
    phonetic: "/ˈfiːtʃər/",
    meaning: "特征",
    halconMeaning: "描述图像或区域属性的数值",
    operators: ["cooc_feature_image", "cooc_feature_matrix"],
    frequency: 2,
    rank: 263
  },
  {
    word: "convol",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["convol_image", "convol_gabor"],
    frequency: 2,
    rank: 264
  },
  {
    word: "optical",
    phonetic: "/ˈɒptɪkl/",
    meaning: "光学",
    halconMeaning: "与光传播和处理相关的",
    operators: ["optical_flow_mg", "optical_flow_scale"],
    frequency: 2,
    rank: 265
  },
  {
    word: "flow",
    phonetic: "/floʊ/",
    meaning: "流",
    halconMeaning: "光流，运动估计的基础",
    operators: ["optical_flow_mg", "optical_flow_scale"],
    frequency: 2,
    rank: 266
  },
  {
    word: "reconstruct",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["reconstruct_3d_from_fundamental_matrix", "reconstruct_height"],
    frequency: 2,
    rank: 267
  },
  {
    word: "ransac",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["proj_match_points_ransac", "proj_match_points_ransac_guided"],
    frequency: 2,
    rank: 268
  },
  {
    word: "bundle",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["bundle_adjust_mosaics", "bundle_adjust_mosaics_multi"],
    frequency: 2,
    rank: 269
  },
  {
    word: "adjust",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["bundle_adjust_mosaics", "bundle_adjust_mosaics_multi"],
    frequency: 2,
    rank: 270
  },
  {
    word: "mosaics",
    phonetic: "",
    meaning: "",
    halconMeaning: "",
    operators: ["bundle_adjust_mosaics", "bundle_adjust_mosaics_multi"],
    frequency: 2,
    rank: 271
  }
];
